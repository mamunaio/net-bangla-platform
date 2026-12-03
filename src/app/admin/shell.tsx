import { Suspense } from "react";
import { AdminSidebar } from "./sidebar";
import { requireAdmin } from "./session";

async function AdminShellContent({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="admin-shell">
      <AdminSidebar />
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
