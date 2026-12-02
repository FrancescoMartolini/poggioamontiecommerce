import { cookies } from 'next/headers';
import { makeT } from './i18n-client';
export { makeT };
export async function getLang() {
  const v = (await cookies()).get('lang')?.value;
  return v === 'it' ? 'it' : 'en';
}
export async function getT() { const lang = await getLang(); return { lang, t: makeT(lang) }; }
