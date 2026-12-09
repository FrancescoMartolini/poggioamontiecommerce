import { db, now, json } from './db';

const fromRow = (r) => ({
  id: r.id, items: json(r.items, []), total: r.total, status: r.status, sessionId: r.session_id,
  email: r.email, phone: r.phone, shipping: json(r.shipping), createdAt: r.created_at, updatedAt: r.updated_at,
});

// Orders are stored only when the D1 binding is available; otherwise payments still work, Stripe keeps the record.
export async function createOrder(items) {
  const d = await db();
  if (!d) return null;
  const id = crypto.randomUUID(), t = now();
  await d.prepare('INSERT INTO orders (id, items, total, created_at, updated_at) VALUES (?, ?, ?, ?, ?)')
    .bind(id, JSON.stringify(items), items.reduce((a, i) => a + i.price * i.qty, 0), t, t).run();
  return id;
}
export async function markPaid(orderId, s) {
  const d = await db();
  if (!d || !orderId) return;
  const shipping = s.collected_information?.shipping_details || s.shipping_details || null;
  await d.prepare(`UPDATE orders SET status = 'paid', session_id = ?, email = ?, phone = ?, shipping = ?, updated_at = ? WHERE id = ?`)
    .bind(s.id, s.customer_details?.email || null, s.customer_details?.phone || null, shipping && JSON.stringify(shipping), now(), orderId).run();
}

export async function listOrders(limit = 100) {
  const d = await db();
  if (!d) return [];
  return (await d.prepare('SELECT * FROM orders ORDER BY created_at DESC LIMIT ?').bind(limit).all()).results.map(fromRow);
}
export async function setOrderStatus(id, status) {
  const d = await db();
  if (!d) throw new Error('D1 binding DB is not configured');
  await d.prepare('UPDATE orders SET status = ?, updated_at = ? WHERE id = ?').bind(status, now(), id).run();
}

const OID = /^[a-f0-9]{24}$/i;
export async function setPaymentRef(id, ref) {
  if (!process.env.MONGODB_URI || !OID.test(id)) return;
  await connect();
  await Order().findByIdAndUpdate(id, { paymentRef: ref });
}
// Idempotent: only a pending order becomes paid, so the webhook and the return page can both call it.
export async function markPaidById(id) {
  if (!process.env.MONGODB_URI || !OID.test(id)) return false;
  await connect();
  return (await Order().updateOne({ _id: id, status: 'pending' }, { status: 'paid' })).modifiedCount > 0;
}
