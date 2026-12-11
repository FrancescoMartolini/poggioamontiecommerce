'use client';
import { useState } from 'react';
import Link from 'next/link';
import Photo from '@/components/Photo';
import { useT } from '@/components/LangProvider';
import Stars from '@/components/Stars';
import { eur } from '@/lib/format';
const CATS = ['red', 'white', 'rose', 'oil', 'single', 'flav'];
export default function ShopClient({ products }) {
  const { t } = useT();
  const [sel, setSel] = useState(null);
  const list = products.filter((p) => !sel || p.category === sel);
  return (
    <>
      <div className="voices">{CATS.map((id) => <button key={id} aria-pressed={sel === id} className={sel === id ? 'on' : ''} onClick={() => setSel(sel === id ? null : id)}>{t('cat.' + id)}</button>)}</div>
      <div className="grid4">
        {list.map((p) => (
          <Link key={p.slug} href={'/product/' + p.slug}>
            <div className="pw"><Photo src={p.image} className="pill" alt={p.name} />{p.isNew && <span className="badge">{t('p.new')}</span>}</div>
            <h3 className="serif">{p.name}</h3>
            <p className="sm">{p.sub}</p>
            <Stars rating={p.rating} count={p.reviews} label={`${t('p.rated')} ${Number(p.rating || 0).toFixed(1)} / 5 (${p.reviews})`} />
            <div className="price">{p.variants.length > 1 ? t('p.from') + ' ' : ''}{eur(Math.min(...p.variants.map((v) => v.price)))}</div>
          </Link>
        ))}
      </div>
    </>
  );
}
