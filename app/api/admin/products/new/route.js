import { isAdmin, back } from '@/lib/admin';
import { createProduct, slugify } from '@/lib/products';
const CATS = ['red', 'white', 'rose', 'oil', 'single', 'flav', 'more'];
const text = (f, k, max) => String(f.get(k) || '').trim().slice(0, max);
// "75 cl; 10,00; 100" -> { label: '75 cl', price: 1000, stock: 100 }. Lines that do not parse are skipped.
const parseVariants = (s) => s.split(/\r?\n/).map((line) => {
  const [label, price, stock] = line.split(/[;|\t]/).map((x) => x.trim());
  const cents = Math.round(parseFloat(String(price || '').replace(/€/g, '').replace(',', '.')) * 100);
  const qty = stock === undefined || stock === '' ? 0 : parseInt(stock, 10);
  return label && cents > 0 && qty >= 0 ? { label: label.slice(0, 40), price: cents, stock: Math.min(qty, 999999) } : null;
}).filter(Boolean).slice(0, 20);
export async function POST(req) {
  if (!(await isAdmin())) return new Response('Unauthorized', { status: 401 });
  const f = await req.formData();
  const name = text(f, 'name', 120);
  const category = text(f, 'category', 20);
  const image = text(f, 'image', 300);
  const variants = parseVariants(text(f, 'variants', 4000));
  const slug = slugify(text(f, 'slug', 80) || name);
  if (!name || !slug) return back('/admin/products/new?e=name');
  if (!CATS.includes(category)) return back('/admin/products/new?e=category');
  if (image && !/^(\/|https:\/\/)/.test(image)) return back('/admin/products/new?e=image');
  if (!variants.length) return back('/admin/products/new?e=variants');
  const ok = await createProduct({ slug, name, category, image, variants, sub: text(f, 'sub', 200), desc: text(f, 'desc', 2000), descIt: text(f, 'descIt', 2000), isNew: f.get('isNew') === 'on' });
  if (!ok) return back('/admin/products/new?e=slug');
  return back(`/admin/products/${slug}?saved=1`);
}
