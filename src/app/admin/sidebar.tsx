"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, BriefcaseBusiness, FileText, Handshake, Images, Inbox, LayoutDashboard, LogOut, Menu, MessageCircleQuestion, Settings, Star, Users, X } from "lucide-react";
import { adminModules } from "./modules";
import { signOut } from "./actions";
import { AdminBrand } from "./brand";

const icons = { pages: FileText, services: BriefcaseBusiness, faq: MessageCircleQuestion, reviews: Star, partners: Handshake, media: Images, users: Users, settings: Settings };
const contentItems = adminModules.map(([slug, label]) => ({ href: "/admin/" + slug, label, Icon: icons[slug] }));
const groups = [
  { label: "Workspace", items: [{ href: "/admin", label: "Overview", Icon: LayoutDashboard }, { href: "/admin/enquiries", label: "Enquiries", Icon: Inbox }] },
  { label: "Website", items: contentItems.slice(0, -2) },
  { label: "Administration", items: contentItems.slice(-2) },
];

export function AdminSidebar() {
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
          {groups.map(({ label, items }) => (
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
          <Link href="/"><ArrowUpRight size={17} aria-hidden="true" />View website</Link>
          <form action={signOut}><button type="submit"><LogOut size={17} aria-hidden="true" />Sign out</button></form>
        </div>
      </div>
    </aside>
  );
}
