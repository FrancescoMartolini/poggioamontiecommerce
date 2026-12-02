import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
const enc = new TextEncoder();
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const key = () => crypto.subtle.importKey('raw', enc.encode(process.env.SESSION_SECRET || ''), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
const sign = async (d) => b64(await crypto.subtle.sign('HMAC', await key(), enc.encode(d)));
export const configured = () => !!(process.env.ADMIN_PASSWORD && process.env.SESSION_SECRET);
// Compares SHA-256 digests so the check takes the same time whatever the input.
async function same(a, b) {
  const [x, y] = await Promise.all([a, b].map(async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s)))));
  let r = 0; for (let i = 0; i < 32; i++) r |= x[i] ^ y[i];
  return r === 0;
}
export const checkPassword = async (pw) => configured() && (await same(pw, process.env.ADMIN_PASSWORD));
export async function makeSession() { const exp = Date.now() + 7 * 864e5; return `${exp}.${await sign(String(exp))}`; }
export async function isAdmin() {
  if (!configured()) return false;
  const v = (await cookies()).get('pam_admin')?.value;
  if (!v) return false;
  const [exp, sig] = v.split('.');
  return Number(exp) > Date.now() && (await same(sig || '', await sign(exp)));
}
export async function requireAdmin() { if (!(await isAdmin())) redirect('/admin/login'); }
export const back = (path) => new Response(null, { status: 303, headers: { Location: path } });
