'use client';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { useT } from '@/components/LangProvider';
import { eur } from '@/lib/format';
export default function Buy({ product }) {
  const { add } = useCart();
  const { t } = useT();
  const [i, setI] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const v = product.variants[i];
  return (
    <div>
      {product.variants.length > 1 && (
        <><div className="lbl">{t('p.size')}</div>
        <div className="chips">{product.variants.map((x, n) => <button key={x.label} className={'chip' + (n === i ? ' on' : '')} aria-pressed={n === i} onClick={() => { setI(n); setAdded(false); }}>{x.label}</button>)}</div></>
      )}
      <div className="total"><span className="serif">{eur(v.price * qty)}</span><span className="sm">{eur(v.price)} {t('p.each')}</span></div>
      <div className="row">
        <div className="qty">
          <button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span><button aria-label="Increase quantity" onClick={() => setQty(qty + 1)}>+</button>
        </div>
        <button className="btn" onClick={() => { add({ slug: product.slug, name: product.name, label: v.label, price: v.price }, qty); setAdded(true); }}>{t('p.add')}</button>
        {added && <span className="price" role="status">{t('p.added')}</span>}
      </div>
      <p className="sm">{t('p.ship')}</p>
    </div>
  );
}
