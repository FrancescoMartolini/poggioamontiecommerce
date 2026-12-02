'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import { useT } from '@/components/LangProvider';
import { eur } from '@/lib/format';
export default function Cart() {
  const { items, setQty, subtotal } = useCart();
  const { t } = useT();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  async function pay() {
    setBusy(true); setErr('');
    try {
      const r = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: items.map(({ slug, label, qty }) => ({ slug, label, qty })) }) });
      const d = await r.json();
      if (!r.ok || !d.url) throw new Error(d.error || t('cart.err'));
      location.href = d.url;
    } catch (e) { setErr(e.message); setBusy(false); }
  }
  return (
    <section className="wrap">
      <h1 className="serif big">{t('cart.title')}</h1>
      <hr className="rule" />
      {items.length === 0 ? <p>{t('cart.empty')} <Link href="/shop" className="u">{t('cart.go')}</Link></p> : (
        <div className="pg cart">
          <div>{items.map((i) => (
            <div className="line" key={i.slug + i.label}>
              <div className="ph pill thumb" />
              <div className="grow"><h3 className="serif">{i.name}</h3><div className="sm">{i.label} · {eur(i.price)} {t('cart.each')}</div></div>
              <div className="qty"><button aria-label="Decrease quantity" onClick={() => setQty(i, i.qty - 1)}>−</button><span>{i.qty}</span><button aria-label="Increase quantity" onClick={() => setQty(i, i.qty + 1)}>+</button></div>
              <div className="price">{eur(i.price * i.qty)}</div>
            </div>))}
          </div>
          <aside className="sum">
            <h2 className="serif">{t('cart.summary')}</h2>
            <div className="split"><span>{t('cart.subtotal')}</span><span className="price">{eur(subtotal)}</span></div>
            <div className="split"><span>{t('cart.shipping')}</span><span className="sm">{t('cart.calc')}</span></div>
            <button className="btn full" disabled={busy} onClick={pay}>{busy ? t('cart.redirect') : t('cart.checkout')}</button>
            <p className="sm">{t('cart.age')}</p>
            {err && <p className="sm" role="alert" style={{ color: '#8A2B1B' }}>{err}</p>}
          </aside>
        </div>
      )}
    </section>
  );
}
