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

// URL-safe slug from a name: "Olio Nuovo 2026" -> "olio-nuovo-2026".
export const slugify = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);

// Adds a product at the end of the shop. Returns false when the slug is already taken.
export async function createProduct(p) {
  const d = await db();
  if (!d) throw new Error('D1 binding DB is not configured');
  if (await d.prepare('SELECT 1 FROM products WHERE slug = ?').bind(p.slug).first()) return false;
  const { pos } = (await d.prepare('SELECT COALESCE(MAX(position), -1) + 1 AS pos FROM products').first()) || { pos: 0 };
  const t = now();
  await d.prepare('INSERT INTO products (slug, position, name, sub, category, description, desc_it, image, variants, is_new, rating, reviews, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?)')
    .bind(p.slug, pos, p.name, p.sub || null, p.category, p.desc || null, p.descIt || null, p.image || null, JSON.stringify(p.variants), p.isNew ? 1 : 0, t, t).run();
  return true;
}
