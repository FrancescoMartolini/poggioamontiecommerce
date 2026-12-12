import { db, now, json } from './db';
import { products as sample } from '@/data/products.mjs';

const fromRow = (r) => r && ({
  slug: r.slug, name: r.name, sub: r.sub || '', category: r.category,
  desc: r.description || '', descIt: r.desc_it || '', image: r.image || '', variants: json(r.variants, []),
  isNew: !!r.is_new, rating: Number(r.rating) || 0, reviews: Number(r.reviews) || 0,
});

export async function getProducts(category) {
  const d = await db();
  if (!d) return category ? sample.filter((p) => p.category === category) : sample;
  const q = category
    ? d.prepare('SELECT * FROM products WHERE category = ? ORDER BY position, slug').bind(category)
    : d.prepare('SELECT * FROM products ORDER BY position, slug');
  return (await q.all()).results.map(fromRow);
}
export async function getProduct(slug) {
  const d = await db();
  if (!d) return sample.find((p) => p.slug === slug) || null;
  return fromRow(await d.prepare('SELECT * FROM products WHERE slug = ?').bind(slug).first());
}

export const dbConfigured = async () => !!(await db());

// App field -> column. Only these can be changed from the admin.
const COLS = { name: 'name', sub: 'sub', category: 'category', desc: 'description', descIt: 'desc_it', image: 'image', variants: 'variants', isNew: 'is_new', rating: 'rating', reviews: 'reviews' };
export async function updateProduct(slug, set) {
  const d = await db();
  if (!d) throw new Error('D1 binding DB is not configured');
  const keys = Object.keys(set).filter((k) => COLS[k]);
  if (!keys.length) return;
  const vals = keys.map((k) => (k === 'variants' ? JSON.stringify(set[k]) : k === 'isNew' ? (set[k] ? 1 : 0) : set[k] ?? null));
  await d.prepare(`UPDATE products SET ${keys.map((k) => `${COLS[k]} = ?`).join(', ')}, updated_at = ? WHERE slug = ?`)
    .bind(...vals, now(), slug).run();
}
