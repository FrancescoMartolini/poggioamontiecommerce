'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import { useT } from '@/components/LangProvider';
import { eur } from '@/lib/format';
const EMPTY = { name: '', email: '', phone: '', street: '', city: '', zip: '', province: '', country: 'IT' };
export default function Cart() {
  const { items, setQty, subtotal } = useCart();
  const { t, lang } = useT();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [cfg, setCfg] = useState({ provider: null, countries: ['IT'] });
  const [c, setC] = useState(EMPTY);
  const [adult, setAdult] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  useEffect(() => {
    fetch('/api/payments').then((r) => r.json()).then(setCfg).catch(() => {});
    setCancelled(new URLSearchParams(location.search).get('cancelled') === '1');
  }, []);
  const nexi = cfg.provider === 'nexi';
  const region = new Intl.DisplayNames([lang], { type: 'region' });
  const field = (k, label, extra = {}) => (
    <div className="fld"><label htmlFor={'f-' + k}>{label}</label>
      <input id={'f-' + k} name={k} value={c[k]} onChange={(e) => setC({ ...c, [k]: e.target.value })} required={k !== 'province'} {...extra} /></div>
  );
  async function pay() {
    if (!adult) { setErr(t('cart.adultErr')); return; }
    setBusy(true); setErr('');
    try {
      const r = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: items.map(({ slug, label, qty }) => ({ slug, label, qty })), adult: true, customer: nexi ? c : undefined }) });
      const d = await r.json();
      if (!r.ok || !d.url) throw new Error(d.error || t('cart.err'));
      location.href = d.url;
    } catch (e) { setErr(e.message); setBusy(false); }
  }
  return (
    <section className="wrap">
      <h1 className="serif big">{t('cart.title')}</h1>
      <hr className="rule" />
      {cancelled && <p role="status" className="price">{t('cart.cancelled')}</p>}
      {items.length === 0 ? <p>{t('cart.empty')} <Link href="/shop" className="u">{t('cart.go')}</Link></p> : (
        <div className="pg cart">
          <div>
            {items.map((i) => (
              <div className="line" key={i.slug + i.label}>
                <div className="ph pill thumb" />
                <div className="grow"><h3 className="serif">{i.name}</h3><div className="sm">{i.label} · {eur(i.price)} {t('cart.each')}</div></div>
                <div className="qty"><button aria-label="Decrease quantity" onClick={() => setQty(i, i.qty - 1)}>−</button><span>{i.qty}</span><button aria-label="Increase quantity" onClick={() => setQty(i, i.qty + 1)}>+</button></div>
                <div className="price">{eur(i.price * i.qty)}</div>
              </div>))}
            {nexi && (
              <form id="ship" className="stack" style={{ marginTop: 40 }} onSubmit={(e) => { e.preventDefault(); pay(); }}>
                <h2 className="serif">{t('cart.details')}</h2>
                <div className="f2">{field('name', t('cart.name'), { autoComplete: 'name' })}{field('email', t('cart.email'), { type: 'email', autoComplete: 'email' })}</div>
                <div className="f2">{field('phone', t('cart.phone'), { type: 'tel', autoComplete: 'tel' })}
                  <div className="fld"><label htmlFor="f-country">{t('cart.country')}</label>
                    <select id="f-country" value={c.country} onChange={(e) => setC({ ...c, country: e.target.value })}>{cfg.countries.map((k) => <option key={k} value={k}>{region.of(k)}</option>)}</select></div></div>
                {field('street', t('cart.street'), { autoComplete: 'street-address' })}
                <div className="f2">{field('city', t('cart.city'), { autoComplete: 'address-level2' })}{field('zip', t('cart.zip'), { autoComplete: 'postal-code' })}</div>
                {field('province', t('cart.province'), { maxLength: 3 })}
              </form>)}
          </div>
          <aside className="sum">
            <h2 className="serif">{t('cart.summary')}</h2>
            <div className="split"><span>{t('cart.subtotal')}</span><span className="price">{eur(subtotal)}</span></div>
            <div className="split"><span>{t('cart.shipping')}</span><span className="sm">{t('cart.calc')}</span></div>
            <label className="chk"><input type="checkbox" checked={adult} onChange={(e) => { setAdult(e.target.checked); setErr(''); }} /> {t('cart.adult')}</label>
            <button className="btn full" disabled={busy} {...(nexi ? { type: 'submit', form: 'ship' } : { onClick: pay })}>{busy ? t('cart.redirect') : t('cart.checkout')}</button>
            {err && <p className="sm" role="alert" style={{ color: '#8A2B1B' }}>{err}</p>}
          </aside>
        </div>
      )}
    </section>
  );
}
