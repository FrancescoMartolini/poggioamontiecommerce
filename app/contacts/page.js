import { getT } from '@/lib/i18n';
export const metadata = { title: 'Contacts – Poggio a’ Monti' };
export default async function Contacts() {
  const { t } = await getT();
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
    </section>
  );
}
