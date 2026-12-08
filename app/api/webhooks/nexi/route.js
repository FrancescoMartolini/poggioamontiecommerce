import { getOrder, isPaid } from '@/lib/nexi';
import { markPaidById } from '@/lib/orders';
export const dynamic = 'force-dynamic';

// Nexi pushes a JSON notification when the payment ends. We never trust its content:
// we only read the order id and ask Nexi (with our API key) what really happened.
export async function POST(req) {
  let body;
  try { body = await req.json(); } catch { return new Response('Bad request', { status: 400 }); }
  const orderId = String(body?.operation?.orderId || body?.orderId || body?.order?.orderId || '');
  if (!/^[A-Za-z0-9]{1,27}$/.test(orderId)) { console.warn('nexi webhook without orderId', JSON.stringify(body).slice(0, 300)); return new Response('ok'); }
  try {
    if (isPaid(await getOrder(orderId))) await markPaidById(orderId);
  } catch (e) {
    console.error('nexi webhook check failed', e);
    return new Response('retry', { status: 500 }); // Nexi will try again
  }
  return Response.json({ received: true });
}
