import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { dbConfigured } from '@/lib/products';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'New product', robots: { index: false } };
const CATEGORIES = [
  ['red', 'Red wine'], ['white', 'White wine'], ['rose', 'Rosé wine'], ['oil', 'Extra virgin olive oil'],
  ['single', 'Single-varietal oil'], ['flav', 'Flavoured oil'], ['more', 'Other (Vin Santo, jam…)'],
];
const ERR = {
  name: 'Enter a name.',
  category: 'Choose a category.',
  slug: 'This web address is already used by another product: change it.',
  image: 'The photo path must start with / or https://',
  variants: 'Add at least one size, one per line: name; price; stock (e.g. 75 cl; 10,00; 100).',
};
export default async function NewProduct({ searchParams }) {
  await requireAdmin();
  const { e } = await searchParams;
  const db = await dbConfigured();
  const F = ({ id, label, ...rest }) => <div className="fld"><label htmlFor={id}>{label}</label><input id={id} name={id} {...rest} /></div>;
  return (
    <section className="wrap" style={{ maxWidth: 720 }}>
      <Link href="/admin" className="sm">← Admin</Link>
      <h1 className="serif big">New product</h1>
      {!db ? <p className="err">The D1 database (binding DB) is not available: products cannot be added.</p> : (
        <form method="post" action="/api/admin/products/new" className="stack">
          {e && ERR[e] && <p role="alert" className="err">{ERR[e]}</p>}
          <F id="name" label="Name" required maxLength={120} />
          <F id="slug" label="Web address (optional, e.g. olio-nuovo: made from the name if empty)" maxLength={80} pattern="[a-z0-9\-]*" />
          <div className="fld"><label htmlFor="category">Category</label>
            <select id="category" name="category" required defaultValue="">
              <option value="" disabled>Choose…</option>
              {CATEGORIES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select></div>
          <F id="sub" label="Subtitle" maxLength={200} />
          <F id="image" label="Photo (e.g. /images/products/oro.jpg)" maxLength={300} />
          <div className="fld"><label htmlFor="desc">Description (EN)</label><textarea id="desc" name="desc" rows="4" /></div>
          <div className="fld"><label htmlFor="descIt">Description (IT)</label><textarea id="descIt" name="descIt" rows="4" /></div>
          <div className="fld"><label htmlFor="variants">Sizes and prices: one per line, “name; price €; stock”</label>
            <textarea id="variants" name="variants" rows="4" required placeholder={'75 cl; 10,00; 100\n1,5 L; 22,00; 20'} /></div>
          <label className="chk"><input type="checkbox" name="isNew" defaultChecked /> Mark as “New” (badge in the shop)</label>
          <button className="btn" type="submit">Add product</button>
        </form>
      )}
    </section>
  );
}
