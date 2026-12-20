import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { signIn } from "../actions";
import { AdminBrand } from "../brand";
import { currentUser, loginConfigured } from "../session";
import { PasswordField } from "./password";

async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await currentUser()) redirect("/admin");
  const { error } = await searchParams;
  const configured = loginConfigured();

  return (
    <main className="admin-login">
      <div className="admin-login-column">
        <AdminBrand href="/admin/login" />
        <div className="admin-login-content">
          <div className="admin-login-heading">
            <h1>Sign in</h1>
            <p>Manage website enquiries and leads.</p>
          </div>
          <form action={signIn}>
            {error && <p className="admin-form-alert" role="alert">{error === "locked" ? "Too many failed attempts. Try again in 15 minutes." : "Sign-in failed. Check your details and try again."}</p>}
            {!configured && <p className="admin-form-alert">Admin sign-in is unavailable until it has been configured.</p>}
            <div>
              <label htmlFor="admin-login">Email</label>
              <input id="admin-login" name="login" autoComplete="username" autoCapitalize="none" spellCheck={false} maxLength={254} required />
              <small>The main administrator types admin here.</small>
            </div>
            <div>
              <label htmlFor="admin-password">Password</label>
              <PasswordField />
            </div>
            <button type="submit" className="admin-login-submit" disabled={!configured}>Sign in <ArrowRight size={17} aria-hidden="true" /></button>
          </form>
        </div>
        <Link className="admin-back" href="/"><ArrowLeft size={16} aria-hidden="true" /> Back to website</Link>
      </div>
      <div className="admin-login-visual" aria-hidden="true">
        <Image src="/why-choose-us/office-workspace.jpg" alt="" fill sizes="(min-width: 800px) 52vw, 1px" className="admin-login-image" />
      </div>
    </main>
  );
}

export default function LoginPage(props: Parameters<typeof Login>[0]) {
  return <Suspense fallback={<p className="admin-loading">Loading sign-in…</p>}><Login {...props} /></Suspense>;
}
