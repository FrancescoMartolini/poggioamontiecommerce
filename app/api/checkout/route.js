import { cookies } from 'next/headers';
import { stripe } from '@/lib/stripe';
import { createHpp } from '@/lib/nexi';
import { getProduct } from '@/lib/products';
import { createOrder, setPaymentRef } from '@/lib/orders';
import { provider, countries, A3 } from '@/lib/payments';
export const dynamic = 'force-dynamic';
const fail = (error, status) => Response.json({ error }, { status });

function cleanCustomer(c = {}) {
  const s = (k, n) => String(c[k] ?? '').trim().slice(0, n);
  const o = { name: s('name', 100), email: s('email', 120), phone: s('phone', 30), street: s('street', 120), city: s('city', 60), zip: s('zip', 12), province: s('province', 3).toUpperCase(), country: s('country', 2).toUpperCase() };
  const ok = o.name && /^\S+@\S+\.\S+$/.test(o.email) && o.phone && o.street && o.city && o.zip && countries().includes(o.country) && (!o.province || /^[A-Z]{2,3}$/.test(o.province));
  return ok ? o : null;
}

export async function POST(req) {
  const prov = provider();
  if (!prov) return fail('Payments are not configured yet.', 503);
  let body;
  try { body = await req.json(); } catch { return fail('Bad request.', 400); }

  // Never trust prices from the browser: rebuild every line from the catalogue.
  const items = [];
  for (const it of (Array.isArray(body.items) ? body.items : []).slice(0, 50)) {
    const p = await getProduct(String(it.slug));
    const v = p?.variants.find((x) => x.label === it.label);
    const qty = Math.floor(Number(it.qty));
    if (!v || !(qty >= 1 && qty <= 99)) return fail('Invalid cart item.', 400);
    items.push({ slug: p.slug, name: p.name, label: v.label, price: v.price, qty });
  }
  if (!items.length) return fail('Your cart is empty.', 400);
  if (body.adult !== true) return fail('Please confirm that you are 18 or older.', 400);

  const origin = process.env.SITE_URL || new URL(req.url).origin;
  const flat = Number(process.env.SHIPPING_FLAT_CENTS) > 0 ? Number(process.env.SHIPPING_FLAT_CENTS) : 0;
  try {
    return prov === 'nexi' ? await payWithNexi(body, items, origin, flat) : await payWithStripe(items, origin, flat);
  } catch (e) {
    console.error('checkout failed', e);
    return fail('Could not start the payment. Please try again.', 502);
  }
}

async function payWithNexi(body, items, origin, flat) {
  const c = cleanCustomer(body.customer);
  if (!c) return fail('Please check your delivery details.', 400);
  const lang = (await cookies()).get('lang')?.value === 'it' ? 'ita' : 'eng';
  const total = items.reduce((a, i) => a + i.price * i.qty, 0) + flat;
  const shipping = { name: c.name, address: { line1: c.street, city: c.city, postal_code: c.zip, state: c.province, country: c.country } };
  // Order id doubles as Nexi orderId (max 27 chars; a Mongo id has 24).
  const id = (await createOrder(items, { provider: 'nexi', email: c.email, phone: c.phone, shipping, total })) || crypto.randomUUID().replace(/-/g, '').slice(0, 24);
  const addr = { name: c.name, street: c.street, city: c.city, postCode: c.zip, ...(c.province ? { province: c.province } : {}), country: A3[c.country] };
  const r = await createHpp({
    order: { orderId: id, amount: String(total), currency: 'EUR', description: 'Poggio a Monti online order', customerInfo: { cardHolderName: c.name, cardHolderEmail: c.email, billingAddress: addr, shippingAddress: addr } },
    paymentSession: { actionType: 'PAY', amount: String(total), language: lang, captureType: 'IMPLICIT', resultUrl: `${origin}/checkout/success?order=${id}`, cancelUrl: `${origin}/cart?cancelled=1`, notificationUrl: `${origin}/api/webhooks/nexi` },
  });
  if (!r?.hostedPage) throw new Error('Nexi did not return a hostedPage');
  await setPaymentRef(id, r.securityToken);
  return Response.json({ url: r.hostedPage });
}

async function payWithStripe(items, origin, flat) {
  const orderId = await createOrder(items, { provider: 'stripe' });
  const session = await stripe().checkout.sessions.create({
    mode: 'payment',
    line_items: items.map((i) => ({ quantity: i.qty, price_data: { currency: 'eur', unit_amount: i.price, product_data: { name: `${i.name} – ${i.label}` } } })),
    shipping_address_collection: { allowed_countries: countries() },
    phone_number_collection: { enabled: true },
    ...(flat > 0 ? { shipping_options: [{ shipping_rate_data: { type: 'fixed_amount', display_name: 'Shipping', fixed_amount: { amount: flat, currency: 'eur' } } }] } : {}),
    custom_text: {
      ...(flat > 0 ? {} : { shipping_address: { message: 'The farm will confirm the shipping cost by WhatsApp or email.' } }),
      submit: { message: 'By paying you confirm that you are 18 or older.' },
    },
    metadata: { orderId: orderId || '' },
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/cart`,
  });
  return Response.json({ url: session.url });
}
