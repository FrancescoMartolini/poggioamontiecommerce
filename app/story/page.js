import Link from 'next/link';
import { getT } from '@/lib/i18n';
export const metadata = { title: 'Our story – Poggio a’ Monti' };
export default async function Story() {
  const { t } = await getT();
  return (
    <section className="wrap">
      <h1 className="serif mega reveal">Poggio a’Monti</h1>
      <div className="g3">
        <div className="sm2 reveal">{['p1', 'p2', 'p3', 'p4'].map((k) => <p key={k}>{t('story.' + k)}</p>)}</div>
        <div className="arch tall hero-arch" data-hero-arch role="img" aria-label="Chianti vineyard at dusk" />
        <div className="sm2 reveal">
          <h2 className="serif">{t('story.title')}</h2><hr className="rule" />
          <p>{t('story.side')}</p>
          <div className="row"><Link href="/shop" className="btn">{t('story.cta')}</Link><Link href="/activities" className="bo">{t('story.cta2')}</Link></div>
        </div>
      </div>
    </section>
  );
}
