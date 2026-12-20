"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Bot, Columns3, Inbox, LayoutDashboard, LogOut, Menu, Settings, UserRound, Users, X } from "lucide-react";
import { signOut } from "./actions";
import { AdminBrand } from "./brand";

type Props = { name: string; role: string; limited: boolean; settings: boolean; team: boolean };

const menu = ({ limited, settings, team }: Props) => limited ? [] : [
  { label: "CRM", items: [
    { href: "/admin", label: "Overview", Icon: LayoutDashboard },
    { href: "/admin/enquiries", label: "Enquiries", Icon: Inbox },
    { href: "/admin/pipeline", label: "Pipeline", Icon: Columns3 },
  ] },
  ...(settings ? [{ label: "Setup", items: [
    { href: "/admin/assistant", label: "AI assistant", Icon: Bot },
    { href: "/admin/settings", label: "Settings", Icon: Settings },
    ...(team ? [{ href: "/admin/team", label: "Team", Icon: Users }] : []),
  ] }] : []),
];

export function AdminSidebar(props: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-heading">
        <AdminBrand />
        <button type="button" className="admin-menu-toggle admin-icon-button" aria-label={open ? "Close menu" : "Open menu"} aria-controls="admin-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <div id="admin-menu" data-open={open} onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          event.currentTarget.parentElement?.querySelector<HTMLButtonElement>(".admin-menu-toggle")?.focus();
        }
      }}>
        <nav aria-label="Admin navigation">
          {menu(props).map(({ label, items }) => (
            <div className="admin-nav-group" key={label}>
              <p>{label}</p>
              {items.map(({ href, label, Icon }) => {
                const active = pathname === href || (href !== "/admin" && pathname.startsWith(href + "/"));
                return <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}><Icon size={17} aria-hidden="true" />{label}</Link>;
              })}
            </div>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <Link href="/admin/account" className="admin-user" aria-current={pathname === "/admin/account" ? "page" : undefined} onClick={() => setOpen(false)}><UserRound size={17} aria-hidden="true" /><span><strong>{props.name}</strong><small>{props.role}</small></span></Link>
          <Link href="/"><ArrowUpRight size={17} aria-hidden="true" />View website</Link>
          <form action={signOut}><button type="submit"><LogOut size={17} aria-hidden="true" />Sign out</button></form>
        </div>
      </div>
    </aside>
  );
}
