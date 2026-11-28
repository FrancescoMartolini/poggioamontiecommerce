'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from './CartProvider';
const LINKS = [['/', 'Home'], ['/story', 'Story'], ['/shop', 'Shop'], ['/activities', 'Activities'], ['/contacts', 'Contacts']];
export default function Nav() {
  const path = usePathname();
  const { count } = useCart();
  return (
    <header className={'nav' + (path === '/' ? ' on-hero' : '')}>
      <nav className="nl" aria-label="Main">
        {LINKS.map(([href, label]) => <Link key={href} href={href} className={(href === '/' ? path === '/' : path.startsWith(href)) ? 'on' : ''}>{label}</Link>)}
      </nav>
      <Link href="/cart" className="bo">Cart ({count})</Link>
    </header>
  );
}
