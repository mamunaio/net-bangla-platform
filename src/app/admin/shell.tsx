import { Suspense } from "react";
import { AdminSidebar } from "./sidebar";
import { redirect } from "next/navigation";
import { can, roles } from "@/lib/roles";
import { currentUser } from "./session";

async function AdminShellContent({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  if (!user) redirect("/admin/login");
  return (
    <div className="admin-shell">
      <AdminSidebar name={user.name} role={roles[user.role].label} limited={user.temporary} settings={can(user, "settings")} team={can(user, "team")} />
      <main className="admin-main">{children}</main>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading dashboard…</p>}>
      <AdminShellContent>{children}</AdminShellContent>
    </Suspense>
  );
}
