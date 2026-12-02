'use client';
import { createContext, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { makeT } from '@/lib/i18n-client';
const Ctx = createContext({ lang: 'en', t: makeT('en') });
export const useT = () => useContext(Ctx);
export default function LangProvider({ lang, children }) {
  return <Ctx.Provider value={{ lang, t: makeT(lang) }}>{children}</Ctx.Provider>;
}
export function LangSwitch() {
  const { lang } = useT();
  const router = useRouter();
  const next = lang === 'it' ? 'en' : 'it';
  return (
    <button className="lang" aria-label={next === 'it' ? 'Passa all’italiano' : 'Switch to English'} onClick={() => { document.cookie = `lang=${next};path=/;max-age=31536000;samesite=lax`; router.refresh(); }}>
      {next.toUpperCase()}
    </button>
  );
}
