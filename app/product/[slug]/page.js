import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct } from '@/lib/products';
import Buy from './Buy';
export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  return { title: p ? `${p.name} – Poggio a’ Monti` : 'Not found' };
}
export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  return (
    <section className="wrap">
      <Link href="/shop" className="sm">← Back to the shop</Link>
      <div className="pg">
        <div className="ph arch tall" />
        <div>
          <h1 className="serif big">{p.name}</h1>
          <div className="sub">{p.sub}</div>
          <hr className="rule" />
          <p>{p.desc}</p>
          <Buy product={p} />
        </div>
      </div>
    </section>
  );
}
