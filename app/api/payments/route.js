import { provider, countries } from '@/lib/payments';
export const dynamic = 'force-dynamic';
export async function GET() { return Response.json({ provider: provider(), countries: countries() }); }
