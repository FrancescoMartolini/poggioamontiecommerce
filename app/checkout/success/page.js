import Link from 'next/link';
import ClearCart from './ClearCart';
import { getT } from '@/lib/i18n';
import { getOrder, isPaid } from '@/lib/nexi';
import { markPaidById } from '@/lib/orders';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Thank you – Poggio a’ Monti' };

export default async function Success({ searchParams }) {
  const { order } = await searchParams;
  const { t } = await getT();
  let paid = true;
  if (order) { // Nexi: the return page does not prove anything, so ask Nexi for the real outcome
    paid = false;
    if (/^[A-Za-z0-9]{1,27}$/.test(order)) {
      try { if (isPaid(await getOrder(order))) { paid = true; await markPaidById(order); } } catch (e) { console.error('nexi check failed', e); }
    }
  }
  return (
    <section className="wrap">
      {paid && <ClearCart />}
      <h1 className="serif big">{t(paid ? 'ok.title' : 'ok.pt')}</h1>
      <hr className="rule" />
      <p style={{ maxWidth: 560 }}>{t(paid ? 'ok.text' : 'ok.ptext')}</p>
      <Link href={paid ? '/shop' : '/cart'} className="btn">{t(paid ? 'ok.cont' : 'ok.back')}</Link>
    </section>
  );
}
