import { D } from './dict';
export const makeT = (lang) => (k) => D[k]?.[lang === 'it' ? 1 : 0] ?? k;
