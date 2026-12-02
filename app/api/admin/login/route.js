import { checkPassword, makeSession, back } from '@/lib/admin';
export async function POST(req) {
  const f = await req.formData();
  if (!(await checkPassword(String(f.get('password') || '')))) return back('/admin/login?e=1');
  const secure = new URL(req.url).protocol === 'https:' ? '; Secure' : '';
  return new Response(null, { status: 303, headers: { Location: '/admin', 'Set-Cookie': `pam_admin=${await makeSession()}; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800${secure}` } });
}
