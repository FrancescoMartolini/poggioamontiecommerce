// Writes .wrangler/seed.sql from data/products.mjs; the npm scripts then load it into D1:
//   npm run db:seed          (remote)      npm run db:seed:local
// Existing products are left alone, so prices, stock and photos edited in the admin are kept.
// Add --overwrite to replace them with the values in data/products.mjs.
import { mkdirSync, writeFileSync } from 'node:fs';
import { products } from '../data/products.mjs';

const overwrite = process.argv.includes('--overwrite');
const q = (v) => (v == null ? 'NULL' : typeof v === 'number' ? String(v) : `'${String(v).replace(/'/g, "''")}'`);
const t = new Date().toISOString();
const cols = ['slug', 'position', 'name', 'sub', 'category', 'description', 'desc_it', 'image', 'variants', 'created_at', 'updated_at'];
const sql = products.map((p, i) => {
  const vals = [p.slug, i, p.name, p.sub, p.category, p.desc, p.descIt, p.image, JSON.stringify(p.variants), t, t];
  const onConflict = overwrite
    ? `ON CONFLICT (slug) DO UPDATE SET ${cols.slice(1, -2).map((c) => `${c} = excluded.${c}`).join(', ')}, updated_at = excluded.updated_at`
    : 'ON CONFLICT (slug) DO NOTHING';
  return `INSERT INTO products (${cols.join(', ')}) VALUES (${vals.map(q).join(', ')}) ${onConflict};`;
}).join('\n');

mkdirSync('.wrangler', { recursive: true });
writeFileSync('.wrangler/seed.sql', sql + '\n');
console.log(`Wrote .wrangler/seed.sql with ${products.length} products${overwrite ? ' (overwrite)' : ''}`);
