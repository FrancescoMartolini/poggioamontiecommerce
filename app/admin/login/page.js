import { configured } from '@/lib/admin';
export const metadata = { title: 'Admin', robots: { index: false } };
export default async function Login({ searchParams }) {
  const { e } = await searchParams;
  return (
    <section className="wrap" style={{ maxWidth: 460 }}>
      <h1 className="serif big">Admin</h1>
      {!configured() ? <p>Set <code>ADMIN_PASSWORD</code> and <code>SESSION_SECRET</code> to enable the admin area.</p> : (
        <form method="post" action="/api/admin/login" className="fld">
          <label htmlFor="pw">Password</label>
          <input id="pw" name="password" type="password" autoComplete="current-password" required />
          {e && <p role="alert" className="err">Wrong password.</p>}
          <button className="btn" type="submit">Log in</button>
        </form>
      )}
    </section>
  );
}
