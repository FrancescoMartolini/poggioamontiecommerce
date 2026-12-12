import { getCloudflareContext } from '@opennextjs/cloudflare';

// The D1 binding `DB` (see wrangler.jsonc), or null when it is not available,
// e.g. plain `next dev` outside the Workers runtime: the site then runs on the sample data.
export async function db() {
  try { return (await getCloudflareContext({ async: true })).env.DB || null; }
  catch { return null; }
}
export const now = () => new Date().toISOString();
export const json = (s, fallback = null) => { try { return s ? JSON.parse(s) : fallback; } catch { return fallback; } };
