import Stripe from 'stripe';
let client;
// Returns null until STRIPE_SECRET_KEY is set. The fetch client is required on Cloudflare Workers.
export const stripe = () => {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return (client ||= new Stripe(key, { httpClient: Stripe.createFetchHttpClient() }));
};
