import { getT } from '@/lib/i18n';
import Stars from '@/components/Stars';
import { getGoogleReviews, reviewsUrl } from '@/lib/greviews';
export const metadata = { title: 'Contacts – Poggio a’ Monti' };
export default async function Contacts() {
  const { t } = await getT();
  const g = await getGoogleReviews();
  return (
    <section className="wrap">
      <div className="pg contact">
        <div className="ph arch tall" />
        <div>
          <h1 className="serif big">{t('c.thanks')}</h1>
          <h2 className="serif">{t('c.head')}</h2>
          <p>{t('c.q')}<br />WhatsApp <a className="u" href="https://wa.me/393473156303">+39 347 315 6303</a><br />{t('c.or')} <a className="u" href="mailto:frantoionencioni@gmail.com">frantoionencioni@gmail.com</a></p>
          <p>{t('shop.note')}</p>
          <a className="btn" href="https://www.google.com/maps/search/?api=1&query=Poggio+a+Monti+Nencioni+Chianti" target="_blank" rel="noopener">{t('c.maps')}</a>
        </div>
      </div>
      <div className="rev">
        <h2 className="serif">{t('c.rev')}</h2>
        {g && <Stars rating={g.rating} count={g.count} label={`Google ${g.rating} / 5 (${g.count})`} />}
        {g?.items.length > 0 && (
          <div className="revs">{g.items.map((r, i) => (
            <blockquote key={i}><p>“{r.text.length > 280 ? r.text.slice(0, 277) + '…' : r.text}”</p><footer className="sm">{r.author} · {r.rating} ★ · {r.when}</footer></blockquote>))}</div>)}
        <a className="bo" href={reviewsUrl()} target="_blank" rel="noopener">{t(g ? 'c.revall' : 'c.revgo')}</a>
        {g && <p className="sm">{t('c.revsrc')}</p>}
      </div>
    </section>
  );
}
