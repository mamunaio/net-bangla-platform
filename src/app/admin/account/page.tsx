import { redirect } from "next/navigation";
import { roles } from "@/lib/roles";
import { changePassword } from "../actions";
import { currentUser, ownerId } from "../session";

const errors: Record<string, string> = {
  current: "The current password is not correct.",
  new: "Use a new password of at least 10 characters.",
  repeat: "The two new passwords do not match.",
  locked: "Too many failed attempts. Try again in 15 minutes.",
};

export default async function AccountPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const user = await currentUser();
  if (!user) redirect("/admin/login");
  const { saved, error } = await searchParams;
  return (
    <div className="admin-overview">
      <header className="admin-page-heading"><div><h1>My account</h1><p>{user.name}{user.email && " · " + user.email} · {roles[user.role].label}</p></div></header>
      {saved && <p className="admin-form-ok" role="status">Your password has been changed. Other devices have been signed out.</p>}
      {error && <p className="admin-form-alert" role="alert">{errors[error] ?? "Check the fields and try again."}</p>}
      {user.id === ownerId ? <p className="admin-panel">This password is set on the server as ADMIN_PASSWORD and cannot be changed here. For daily work, create a personal account on the Team page.</p> : (
        <form action={changePassword} className="admin-panel admin-edit-form">
          <h2>{user.temporary ? "Choose your own password to continue" : "Change password"}</h2>
          <input type="hidden" name="username" autoComplete="username" value={user.email} readOnly />
          <label>{user.temporary ? "Temporary password" : "Current password"}<input name="current" type="password" autoComplete="current-password" maxLength={512} required /></label>
          <label>New password<input name="next" type="password" autoComplete="new-password" minLength={10} maxLength={200} required /><small>At least 10 characters.</small></label>
          <label>New password again<input name="repeat" type="password" autoComplete="new-password" minLength={10} maxLength={200} required /></label>
          <button type="submit">Save password</button>
        </form>
      )}
    </div>
  );
}
