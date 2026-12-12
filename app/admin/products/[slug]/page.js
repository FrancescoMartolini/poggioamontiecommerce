import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin';
import { getProduct, dbConfigured } from '@/lib/products';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Edit product', robots: { index: false } };
export default async function EditProduct({ params, searchParams }) {
  await requireAdmin();
  const { slug } = await params;
  const { saved, e } = await searchParams;
  const p = (await dbConfigured()) && (await getProduct(slug));
  if (!p) notFound();
  const F = ({ id, label, ...rest }) => <div className="fld"><label htmlFor={id}>{label}</label><input id={id} name={id} {...rest} /></div>;
  return (
    <section className="wrap" style={{ maxWidth: 720 }}>
      <Link href="/admin" className="sm">← Admin</Link>
      <h1 className="serif big">{p.name}</h1>
      {saved && <p role="status" className="price">Saved ✓</p>}
      {e && <p role="alert" className="err">The photo path must start with / or https://</p>}
      <form method="post" action="/api/admin/products" className="stack">
        <input type="hidden" name="slug" value={p.slug} />
        <F id="name" label="Name" defaultValue={p.name} required />
        <F id="sub" label="Subtitle" defaultValue={p.sub} />
        <F id="image" label="Photo (e.g. /images/products/oro.jpg)" defaultValue={p.image || ''} />
        <div className="fld"><label htmlFor="desc">Description (EN)</label><textarea id="desc" name="desc" rows="4" defaultValue={p.desc} /></div>
        <div className="fld"><label htmlFor="descIt">Description (IT)</label><textarea id="descIt" name="descIt" rows="4" defaultValue={p.descIt || ''} /></div>
        <label className="chk"><input type="checkbox" name="isNew" defaultChecked={!!p.isNew} /> Mark as “New” (badge in the shop)</label>
        <div className="f2"><F id="rating" label="Average rating (0–5)" defaultValue={p.reviews ? p.rating : ''} inputMode="decimal" /><F id="reviews" label="Number of reviews" defaultValue={p.reviews || 0} inputMode="numeric" /></div>
        {p.variants.map((v, i) => (
          <div className="f2" key={v.label}><F id={`price_${i}`} label={`${v.label} – price (€)`} defaultValue={(v.price / 100).toFixed(2)} inputMode="decimal" /><F id={`stock_${i}`} label="Stock" defaultValue={v.stock} inputMode="numeric" /></div>))}
        <button className="btn" type="submit">Save</button>
      </form>
    </section>
  );
}
