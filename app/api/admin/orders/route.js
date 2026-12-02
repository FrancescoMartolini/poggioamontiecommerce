import { isAdmin, back } from '@/lib/admin';
import { setOrderStatus } from '@/lib/orders';
const OK = ['pending', 'paid', 'shipped', 'cancelled'];
export async function POST(req) {
  if (!(await isAdmin())) return new Response('Unauthorized', { status: 401 });
  const f = await req.formData();
  const id = String(f.get('id') || ''), status = String(f.get('status') || '');
  if (/^[a-f0-9]{24}$/i.test(id) && OK.includes(status)) await setOrderStatus(id, status);
  return back('/admin');
}
