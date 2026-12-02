import Link from 'next/link';
import ClearCart from './ClearCart';
import { getT } from '@/lib/i18n';
export const metadata = { title: 'Thank you – Poggio a’ Monti' };
export default async function Success() {
  const { t } = await getT();
  return (
    <section className="wrap">
      <ClearCart />
      <h1 className="serif big">{t('ok.title')}</h1>
      <hr className="rule" />
      <p style={{ maxWidth: 560 }}>{t('ok.text')}</p>
      <Link href="/shop" className="btn">{t('ok.cont')}</Link>
    </section>
  );
}
