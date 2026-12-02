'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from './CartProvider';
import { useT, LangSwitch } from './LangProvider';
const LINKS = [['/', 'home'], ['/story', 'story'], ['/shop', 'shop'], ['/activities', 'activities'], ['/contacts', 'contacts']];
const isOn = (path, href) => (href === '/' ? path === '/' : path.startsWith(href));
export default function Nav() {
  const path = usePathname();
  const { count } = useCart();
  const { t } = useT();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement, prev = root.style.overflow;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const mq = matchMedia('(min-width:961px)');
    const onSize = () => mq.matches && setOpen(false);
    root.style.overflow = 'hidden'; // page behind the menu must not scroll
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onSize);
    return () => { root.style.overflow = prev; document.removeEventListener('keydown', onKey); mq.removeEventListener('change', onSize); };
  }, [open]);

  if (path.startsWith('/admin')) return null;
  return (
    <>
      <header className={'nav' + (path === '/' ? ' on-hero' : '') + (open ? ' menu-open' : '')}>
        <button className="burger" aria-label={t(open ? 'nav.close' : 'nav.open')} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className="nl" aria-label="Main">
          {LINKS.map(([href, k]) => <Link key={href} href={href} className={isOn(path, href) ? 'on' : ''}>{t('nav.' + k)}</Link>)}
        </nav>
        <div className="navr"><LangSwitch /><Link href="/cart" className="bo">{t('nav.cart')} ({count})</Link></div>
      </header>
      <div id="mobile-menu" className={'mm' + (open ? ' show' : '')}>
        <nav aria-label="Menu">
          {LINKS.map(([href, k], i) => (
            <Link key={href} href={href} className={'item' + (isOn(path, href) ? ' on' : '')} style={{ '--i': i }} onClick={() => setOpen(false)}>
              <small>0{i + 1}</small>{t('nav.' + k)}
            </Link>
          ))}
        </nav>
        <p className="mm-foot">WhatsApp <a href="https://wa.me/393473156303" className="u">+39 347 315 6303</a></p>
      </div>
    </>
  );
}
