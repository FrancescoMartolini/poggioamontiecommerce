import { stripe } from '@/lib/stripe';
import { getProduct } from '@/lib/products';
import { createOrder } from '@/lib/orders';
export const dynamic = 'force-dynamic';
const fail = (error, status) => Response.json({ error }, { status });

export async function POST(req) {
  const s = stripe();
  if (!s) return fail('Payments are not configured yet.', 503);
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

  const origin = process.env.SITE_URL || new URL(req.url).origin;
  const flat = Number(process.env.SHIPPING_FLAT_CENTS);
  try {
    const orderId = await createOrder(items);
    const session = await s.checkout.sessions.create({
      mode: 'payment',
      line_items: items.map((i) => ({ quantity: i.qty, price_data: { currency: 'eur', unit_amount: i.price, product_data: { name: `${i.name} – ${i.label}` } } })),
      shipping_address_collection: { allowed_countries: (process.env.SHIP_COUNTRIES || 'IT,DE,FR,AT,ES,NL,BE').split(',') },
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
  } catch (e) {
    console.error('checkout failed', e);
    return fail('Could not start the payment. Please try again.', 502);
  }
}
