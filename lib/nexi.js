// Nexi XPay (Phoenix API, API-key). Hosted Payment Page flow: POST /orders/hpp, then GET /orders/{id}.
// Sandbox is the default; set NEXI_ENV=live for production. NEXI_BASE_URL overrides both (used for tests).
const base = () => process.env.NEXI_BASE_URL || (process.env.NEXI_ENV === 'live'
  ? 'https://xpay.nexigroup.com/api/phoenix-0.0/psp/api/v1'
  : 'https://xpaysandbox.nexigroup.com/api/phoenix-0.0/psp/api/v1');

async function call(path, init = {}) {
  const res = await fetch(base() + path, {
    ...init,
    headers: { 'Content-Type': 'application/json', 'X-API-KEY': process.env.NEXI_API_KEY, 'Correlation-Id': crypto.randomUUID() },
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) { const e = new Error(`Nexi ${res.status}: ${JSON.stringify(data).slice(0, 300)}`); e.status = res.status; throw e; }
  return data;
}
export const createHpp = (body) => call('/orders/hpp', { method: 'POST', body: JSON.stringify(body) });
export const getOrder = (orderId) => call('/orders/' + encodeURIComponent(orderId));
// Paid = the captured amount covers the order amount (we ask for IMPLICIT capture, i.e. automatic).
export function isPaid(status) {
  const o = status?.orderStatus?.order;
  const total = Number(o?.amount || 0), captured = Number(o?.capturedAmount || 0);
  return total > 0 && captured >= total;
}
