export async function POST() {
  return new Response(null, { status: 303, headers: { Location: '/admin/login', 'Set-Cookie': 'pam_admin=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0' } });
}
