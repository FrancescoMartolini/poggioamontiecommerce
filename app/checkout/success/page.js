import Link from 'next/link';
import ClearCart from './ClearCart';
export const metadata = { title: 'Thank you – Poggio a’ Monti' };
export default function Success() {
  return (
    <section className="wrap">
      <ClearCart />
      <h1 className="serif big">Thank you!</h1>
      <hr className="rule" />
      <p style={{ maxWidth: 560 }}>Your payment was received. You will get a confirmation by email, and we will contact you if we need anything for the delivery.</p>
      <Link href="/shop" className="btn">Continue shopping</Link>
    </section>
  );
}
