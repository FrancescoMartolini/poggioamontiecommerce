import { db } from '@/lib/db';
export const dynamic = 'force-dynamic';
// Diagnostic for the D1 setup. Disabled unless HEALTH_TOKEN is set.
// Usage: GET /api/health  with header  x-health-token: <HEALTH_TOKEN>
export async function GET(req) {
  const token = process.env.HEALTH_TOKEN;
  if (!token) return new Response('Not found', { status: 404 });
  if (req.headers.get('x-health-token') !== token) return new Response('Unauthorized', { status: 401 });
  const d = await db();
  if (!d) return Response.json({ ok: false, error: 'D1 binding DB is not available' }, { status: 503 });
  const steps = [];
  const run = async (name, fn) => {
    const t0 = Date.now();
    try { const detail = await fn(); steps.push({ name, ok: true, ms: Date.now() - t0, detail }); return true; }
    catch (e) { steps.push({ name, ok: false, ms: Date.now() - t0, error: String(e?.message || e).slice(0, 300) }); return false; }
  };
  (await run('select', async () => (await d.prepare('SELECT 1 AS one').first('one')) === 1))
    && (await run('products', async () => d.prepare('SELECT COUNT(*) AS n FROM products').first('n')))
    && (await run('orders', async () => d.prepare('SELECT COUNT(*) AS n FROM orders').first('n')));
  const ok = steps.length === 3 && steps.every((s) => s.ok);
  return Response.json({ ok, steps }, { status: ok ? 200 : 500 });
}
