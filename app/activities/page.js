import Photo from '@/components/Photo';
import { getT } from '@/lib/i18n';
export const metadata = { title: 'Activities – Poggio a’ Monti' };
const WA = 'https://wa.me/393473156303';
const PRICES = ['30 €', '35 €', '45 €', ''];
export default async function Activities() {
  const { t } = await getT();
  return (
    <section className="wrap">
      <div className="center"><h1 className="serif big">{t('act.title')}</h1><p>{t('act.sub')}</p></div>
      <div className="grid4 act">
        {[1, 2, 3, 4].map((n) => (
          <div key={n}>
            <Photo className="wide" alt="" />
            <h3 className="serif">{t('act.t' + n)}</h3>
            <p className="sm">{t('act.d' + n)}</p>
            <div className="price">{PRICES[n - 1] ? `${PRICES[n - 1]} ${t('act.pp')}` : '\u00a0'}</div>
            <a className="bo" href={WA} target="_blank" rel="noopener">{t(n === 4 ? 'act.ask' : 'act.book')}</a>
          </div>
        ))}
      </div>
    </section>
  );
}
