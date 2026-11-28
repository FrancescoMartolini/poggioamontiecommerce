'use client';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import { eur } from '@/lib/format';
export default function Cart() {
  const { items, setQty, subtotal } = useCart();
  return (
    <section className="wrap">
      <h1 className="serif big">Your cart</h1>
      <hr className="rule" />
      {items.length === 0 ? <p>Your cart is empty. <Link href="/shop" className="u">Go to the shop</Link></p> : (
        <div className="pg cart">
          <div>{items.map((i) => (
            <div className="line" key={i.slug + i.label}>
              <div className="ph pill thumb" />
              <div className="grow"><h3 className="serif">{i.name}</h3><div className="sm">{i.label} · {eur(i.price)} each</div></div>
              <div className="qty"><button aria-label="Decrease quantity" onClick={() => setQty(i, i.qty - 1)}>−</button><span>{i.qty}</span><button aria-label="Increase quantity" onClick={() => setQty(i, i.qty + 1)}>+</button></div>
              <div className="price">{eur(i.price * i.qty)}</div>
            </div>))}
          </div>
          <aside className="sum">
            <h2 className="serif">Order summary</h2>
            <div className="split"><span>Subtotal</span><span className="price">{eur(subtotal)}</span></div>
            <div className="split"><span>Shipping</span><span className="sm">calculated for your order</span></div>
            <button className="btn full" disabled title="Checkout comes in the next step">Proceed to checkout</button>
          </aside>
        </div>
      )}
    </section>
  );
}
