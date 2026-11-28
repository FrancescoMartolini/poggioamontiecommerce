import { getProducts } from '@/lib/products';
import ShopClient from './ShopClient';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Shop – Poggio a’ Monti' };
export default async function Shop() {
  const products = await getProducts();
  return (
    <section className="wrap">
      <div className="head"><h1 className="serif big">The Shop</h1><p>Organic wines, olive oils and Tuscan specialities, shipped from the farm.</p></div>
      <ShopClient products={products} />
      <p className="note">Shipment is calculated based on your order.</p>
    </section>
  );
}
