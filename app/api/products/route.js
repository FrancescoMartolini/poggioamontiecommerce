import { getProducts } from '@/lib/products';
export const dynamic = 'force-dynamic';
export async function GET(req) {
  const category = new URL(req.url).searchParams.get('category') || undefined;
  return Response.json(await getProducts(category));
}
