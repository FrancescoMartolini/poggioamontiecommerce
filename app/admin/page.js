import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { listOrders } from '@/lib/orders';
import { getProducts, dbConfigured } from '@/lib/products';
import { eur } from '@/lib/format';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin', robots: { index: false } };
const NEXT = { pending: ['paid', 'cancelled'], paid: ['shipped', 'cancelled'], shipped: [], cancelled: [] };
export default async function Admin() {
  await requireAdmin();
  const db = await dbConfigured();
  const [orders, products] = await Promise.all([listOrders(), getProducts()]);
  return (
    <section className="wrap">
      <div className="head"><h1 className="serif big">Admin</h1>
        <form method="post" action="/api/admin/logout"><button className="bo">Log out</button></form></div>
      {!db && <p className="err">The D1 database (binding DB) is not available: orders are not stored and products come from the sample data (read only).</p>}
      <h2 className="serif">Orders</h2>
      <div className="tblw"><table className="tbl">
        <thead><tr><th>Date</th><th>Status</th><th>Customer</th><th>Items</th><th>Total</th><th>Ship to</th><th /></tr></thead>
        <tbody>{orders.length === 0 && <tr><td colSpan="7">No orders yet.</td></tr>}
          {orders.map((o) => {
            const a = o.shipping?.address;
            return (
              <tr key={o.id}>
                <td>{new Date(o.createdAt).toLocaleString('it-IT')}</td><td><b>{o.status}</b></td>
                <td>{o.shipping?.name}<br />{o.email}<br />{o.phone}</td>
                <td>{o.items.map((i) => `${i.qty}× ${i.name} ${i.label}`).join(', ')}</td><td>{eur(o.total)}</td>
                <td>{a ? `${a.line1}, ${a.postal_code} ${a.city} (${a.country})` : '—'}</td>
                <td>{(NEXT[o.status] || []).map((s) => (
                  <form key={s} method="post" action="/api/admin/orders"><input type="hidden" name="id" value={o.id} /><input type="hidden" name="status" value={s} /><button className="bo sm">Mark {s}</button></form>))}</td>
              </tr>);
          })}</tbody></table></div>
      <div className="head" style={{ marginTop: 48 }}><h2 className="serif">Products</h2>{db && <Link href="/admin/products/new" className="btn">+ Add product</Link>}</div>
      <div className="tblw"><table className="tbl">
        <thead><tr><th>Name</th><th>Category</th><th>Prices</th><th>Photo</th><th /></tr></thead>
        <tbody>{products.map((p) => (
          <tr key={p.slug}><td>{p.name}</td><td>{p.category}</td><td>{p.variants.map((v) => `${v.label} ${eur(v.price)} (${v.stock})`).join(' · ')}</td><td>{p.image ? '✓' : '—'}</td>
            <td>{db && <Link href={`/admin/products/${p.slug}`} className="u">Edit</Link>}</td></tr>))}</tbody></table></div>
    </section>
  );
}
