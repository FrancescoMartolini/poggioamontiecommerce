import { stripe } from '@/lib/stripe';
import { markPaid } from '@/lib/orders';
export const dynamic = 'force-dynamic';

export async function POST(req) {
  const s = stripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!s || !secret) return new Response('Not configured', { status: 503 });
  const body = await req.text(); // raw body, needed for the signature
  let event;
  try { event = await s.webhooks.constructEventAsync(body, req.headers.get('stripe-signature'), secret); }
  catch { return new Response('Bad signature', { status: 400 }); }
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    await markPaid(session.metadata?.orderId, session);
  }
  return Response.json({ received: true });
}
