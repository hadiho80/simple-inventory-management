import { LogIn } from "lucide-react";
import { login } from "@/app/actions";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function LoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/admin");
  }

  const params = await searchParams;

  return (
    <main className="page">
      <section className="panel login-box">
        <h1>Login admin</h1>
        <p className="lead">Masuk untuk input, edit, update, dan hapus data barang.</p>
        {params.error ? <div className="alert">{params.error}</div> : null}
        <form action={login} className="form-grid">
          <div className="field">
            <label htmlFor="email">Email</label>
            <input className="input" id="email" name="email" required type="email" />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input className="input" id="password" name="password" required type="password" />
          </div>
          <button className="button" type="submit">
            <LogIn aria-hidden="true" size={18} />
            Masuk
          </button>
        </form>
      </section>
    </main>
  );
}
