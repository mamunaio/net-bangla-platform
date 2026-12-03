import Link from "next/link";
import sitemap from "@/app/sitemap";
import { editablePages } from "@/content/page-editor";
import { AdminShell } from "../shell";

export default function PagesDirectory() {
  return (
    <AdminShell>
      <div className="admin-overview">
        <header className="admin-page-heading"><div><h1>Pages</h1><p>Edit supported sections and open public pages.</p></div></header>
        <ul className="admin-list">
          {Object.entries(editablePages).map(([key, page]) => (
            <li key={key}><Link href={"/admin/pages/" + key} className="admin-panel"><div><strong>{page.label}</strong><small>Hero section · {page.path}</small></div><span>Edit page →</span></Link></li>
          ))}
        </ul>
        <h2>Public pages</h2>
        <ul className="admin-list">
          {sitemap().map(({ url }) => new URL(url).pathname).filter((path) => !path.startsWith("/services/")).map((path) => (
            <li key={path}><Link href={path} className="admin-panel"><strong>{path === "/" ? "Home" : path.slice(1).replaceAll("-", " ")}</strong><span>Open ↗</span></Link></li>
          ))}
        </ul>
      </div>
    </AdminShell>
  );
}
