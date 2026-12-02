import { notFound } from 'next/navigation';
import { legal } from '@/data/legal';
import { getT } from '@/lib/i18n';
export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: `${legal[slug]?.en[0] || 'Legal'} – Poggio a’ Monti` };
}
export default async function Legal({ params }) {
  const { slug } = await params;
  const { lang } = await getT();
  const doc = legal[slug]?.[lang];
  if (!doc) notFound();
  return (
    <section className="wrap legal">
      <h1 className="serif big">{doc[0]}</h1>
      <hr className="rule" />
      {doc[1].map(([h, p]) => <div key={h}><h2>{h}</h2><p>{p}</p></div>)}
    </section>
  );
}
