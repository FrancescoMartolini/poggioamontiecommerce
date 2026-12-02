import { isAdmin, back } from '@/lib/admin';
import { getProduct, updateProduct } from '@/lib/products';
const text = (f, k, max) => String(f.get(k) || '').trim().slice(0, max);
export async function POST(req) {
  if (!(await isAdmin())) return new Response('Unauthorized', { status: 401 });
  const f = await req.formData();
  const slug = text(f, 'slug', 80);
  const p = await getProduct(slug);
  if (!p) return new Response('Not found', { status: 404 });
  const image = text(f, 'image', 300);
  if (image && !/^(\/|https:\/\/)/.test(image)) return back(`/admin/products/${slug}?e=image`);
  const variants = p.variants.map((v, i) => {
    const price = Math.round(parseFloat(text(f, `price_${i}`, 12).replace(',', '.')) * 100);
    const stock = parseInt(text(f, `stock_${i}`, 6), 10);
    return { label: v.label, price: price > 0 ? price : v.price, stock: stock >= 0 ? stock : v.stock };
  });
  await updateProduct(slug, { name: text(f, 'name', 120), sub: text(f, 'sub', 200), desc: text(f, 'desc', 2000), descIt: text(f, 'descIt', 2000), image, variants });
  return back(`/admin/products/${slug}?saved=1`);
}
