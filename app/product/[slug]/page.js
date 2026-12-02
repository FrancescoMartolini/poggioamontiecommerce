import Link from 'next/link';
import { notFound } from 'next/navigation';
import Photo from '@/components/Photo';
import { getProduct } from '@/lib/products';
import { getT } from '@/lib/i18n';
import Buy from './Buy';
export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  return { title: p ? `${p.name} – Poggio a’ Monti` : 'Not found' };
}
export default async function ProductPage({ params }) {
  const { slug } = await params;
  const [p, { t, lang }] = await Promise.all([getProduct(slug), getT()]);
  if (!p) notFound();
  return (
    <section className="wrap">
      <Link href="/shop" className="sm">{t('p.back')}</Link>
      <div className="pg">
        <Photo src={p.image} className="arch tall" alt={p.name} />
        <div>
          <h1 className="serif big">{p.name}</h1>
          <div className="sub">{p.sub}</div>
          <hr className="rule" />
          <p>{lang === 'it' && p.descIt ? p.descIt : p.desc}</p>
          <Buy product={p} />
        </div>
      </div>
    </section>
  );
}
