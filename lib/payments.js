// ISO 3166-1 alpha-2 (shop form) -> alpha-3 (Nexi)
export const A3 = { IT: 'ITA', DE: 'DEU', FR: 'FRA', AT: 'AUT', ES: 'ESP', NL: 'NLD', BE: 'BEL', PT: 'PRT', IE: 'IRL', LU: 'LUX', FI: 'FIN', GR: 'GRC', DK: 'DNK', SE: 'SWE', CH: 'CHE', GB: 'GBR' };
export const countries = () => (process.env.SHIP_COUNTRIES || 'IT,DE,FR,AT,ES,NL,BE').split(',').map((s) => s.trim().toUpperCase()).filter((c) => A3[c]);
// PAYMENT_PROVIDER=nexi|stripe forces one; otherwise Nexi when NEXI_API_KEY is set, else Stripe, else none.
export function provider() {
  const want = (process.env.PAYMENT_PROVIDER || '').toLowerCase();
  const nexi = !!process.env.NEXI_API_KEY, stripe = !!process.env.STRIPE_SECRET_KEY;
  if (want === 'stripe' && stripe) return 'stripe';
  if (want === 'nexi' && nexi) return 'nexi';
  return nexi ? 'nexi' : stripe ? 'stripe' : null;
}
