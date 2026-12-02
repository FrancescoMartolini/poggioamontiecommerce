import { getProducts } from '@/lib/products';
import { getT } from '@/lib/i18n';
import ShopClient from './ShopClient';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Shop – Poggio a’ Monti' };
export default async function Shop() {
  const [products, { t }] = await Promise.all([getProducts(), getT()]);
  return (
    <section className="wrap">
      <div className="head"><h1 className="serif big">{t('shop.title')}</h1><p>{t('shop.intro')}</p></div>
      <ShopClient products={products} />
      <p className="note">{t('shop.note')}</p>
    </section>
  );
}
