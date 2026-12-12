import { db, now, json } from './db';
import { products as sample } from '@/data/products.mjs';

const uri = process.env.MONGODB_URI;
const cache = global._mongo || (global._mongo = { p: null });
const connect = () => (cache.p ||= mongoose.connect(uri));
const Product = () => mongoose.models.Product || mongoose.model('Product', new mongoose.Schema({
  slug: { type: String, unique: true, index: true }, name: String, sub: String, category: String, desc: String, descIt: String, image: String, isNew: { type: Boolean, default: false }, rating: { type: Number, default: 0 }, reviews: { type: Number, default: 0 },
  variants: [{ label: String, price: Number, stock: { type: Number, default: 100 } }],
}, { timestamps: true }));
const plain = (x) => JSON.parse(JSON.stringify(x));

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
const COLS = { name: 'name', sub: 'sub', category: 'category', desc: 'description', descIt: 'desc_it', image: 'image', variants: 'variants' };
export async function updateProduct(slug, set) {
  const d = await db();
  if (!d) throw new Error('D1 binding DB is not configured');
  const keys = Object.keys(set).filter((k) => COLS[k]);
  if (!keys.length) return;
  const vals = keys.map((k) => (k === 'variants' ? JSON.stringify(set[k]) : set[k] ?? null));
  await d.prepare(`UPDATE products SET ${keys.map((k) => `${COLS[k]} = ?`).join(', ')}, updated_at = ? WHERE slug = ?`)
    .bind(...vals, now(), slug).run();
}
