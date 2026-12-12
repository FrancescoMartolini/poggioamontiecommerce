import { db, now, json } from './db';

const cache = global._mongo || (global._mongo = { p: null });
const connect = () => (cache.p ||= mongoose.connect(process.env.MONGODB_URI));
const Order = () => mongoose.models.Order || mongoose.model('Order', new mongoose.Schema({
  items: [{ slug: String, name: String, label: String, price: Number, qty: Number }],
  total: Number, status: { type: String, default: 'pending' },
  sessionId: String, email: String, phone: String, shipping: Object, provider: String, paymentRef: String,
}, { timestamps: true }));

// Orders are stored only when MONGODB_URI is set; otherwise payments still work, Stripe keeps the record.
export async function createOrder(items, extra = {}) {
  if (!process.env.MONGODB_URI) return null;
  await connect();
  const o = await Order().create({ items, total: items.reduce((a, i) => a + i.price * i.qty, 0), ...extra });
  return String(o._id);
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
