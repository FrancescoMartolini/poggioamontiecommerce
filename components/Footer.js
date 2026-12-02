'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useT } from './LangProvider';
export default function Footer() {
  const path = usePathname();
  const { t } = useT();
  if (path === '/' || path.startsWith('/admin')) return null;
  return (
    <footer className="foot">
      <span>© Poggio a’ Monti · Nencioni</span>
      <nav aria-label="Legal">{['privacy', 'cookies', 'terms', 'shipping'].map((s) => <Link key={s} href={`/legal/${s}`}>{t('l.' + s)}</Link>)}</nav>
    </footer>
  );
}
