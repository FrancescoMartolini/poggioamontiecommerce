import mongoose from 'mongoose';
export const dynamic = 'force-dynamic';
// Diagnostic for the MongoDB-on-Cloudflare test. Disabled unless HEALTH_TOKEN is set.
// Usage: GET /api/health  with header  x-health-token: <HEALTH_TOKEN>
export async function GET(req) {
  const token = process.env.HEALTH_TOKEN;
  if (!token) return new Response('Not found', { status: 404 });
  if (req.headers.get('x-health-token') !== token) return new Response('Unauthorized', { status: 401 });
  const uri = process.env.MONGODB_URI;
  if (!uri) return Response.json({ ok: false, error: 'MONGODB_URI is not set' }, { status: 503 });
  const steps = [];
  const run = async (name, fn) => {
    const t0 = Date.now();
    try { const detail = await fn(); steps.push({ name, ok: true, ms: Date.now() - t0, detail }); return true; }
    catch (e) { steps.push({ name, ok: false, ms: Date.now() - t0, error: String(e?.message || e).slice(0, 300) }); return false; }
  };
  let col, id;
  (await run('connect', async () => { const c = (global._mongo ||= { p: null }); await (c.p ||= mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 })); col = mongoose.connection.collection('healthchecks'); }))
    && (await run('ping', async () => (await mongoose.connection.db.admin().ping()).ok))
    && (await run('write', async () => { id = (await col.insertOne({ at: new Date(), note: 'cloudflare test' })).insertedId; }))
    && (await run('read', async () => !!(await col.findOne({ _id: id }))))
    && (await run('delete', async () => (await col.deleteOne({ _id: id })).deletedCount));
  const ok = steps.length === 5 && steps.every((s) => s.ok);
  return Response.json({ ok, runtime: typeof navigator !== 'undefined' ? navigator.userAgent : 'node', steps }, { status: ok ? 200 : 500 });
}
