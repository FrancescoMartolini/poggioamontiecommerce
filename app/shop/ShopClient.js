'use client';
import { useState } from 'react';
import Link from 'next/link';
import { eur } from '@/lib/format';
const CATS = [['red', '01. Organic red wines'], ['white', '02. Organic white wine'], ['rose', '03. Organic rose wine'], ['oil', '04. Organic Extravirgin olive oil'], ['single', '05. Organic Single-varietal extravirgin oil'], ['flav', '06. Flavoured extravirgin olive oil']];
export default function ShopClient({ products }) {
  const [sel, setSel] = useState(null);
  const list = products.filter((p) => !sel || p.category === sel);
  return (
    <>
      <div className="voices">{CATS.map(([id, label]) => <button key={id} aria-pressed={sel === id} className={sel === id ? 'on' : ''} onClick={() => setSel(sel === id ? null : id)}>{label}</button>)}</div>
      <div className="grid4">
        {list.map((p) => (
          <Link key={p.slug} href={'/product/' + p.slug}>
            <div className="ph pill" />
            <h3 className="serif">{p.name}</h3>
            <p className="sm">{p.sub}</p>
            <div className="price">{p.variants.length > 1 ? 'from ' : ''}{eur(Math.min(...p.variants.map((v) => v.price)))}</div>
          </Link>
        ))}
      </div>
    </>
  );
}
