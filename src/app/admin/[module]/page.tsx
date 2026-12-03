import Link from "next/link";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { divisionsData, getServicePagePath } from "@/content/services";
import { publicFaqQuestions, partnerLogos } from "@/content/admin-defaults";
import { enquiryDirectory } from "@/lib/enquiries";
import { readContent } from "@/lib/admin-content";
import { editedFaq, editedPartners, editedReviews } from "@/lib/public-content";
import { saveEntry, saveSettings } from "../content-actions";
import { adminModules } from "../modules";
import { loginConfigured, requireAdmin } from "../session";

type EditorEntry = { title: string; body?: string; role?: string; rating?: number; logo?: string };

function ContentEditor({ entries, module, saved }: {
  entries: EditorEntry[];
  module: "faq" | "reviews" | "partners";
  saved?: string;
}) {
  return (
    <div className="admin-editor-list">
      {entries.map((entry, index) => (
        <details className="admin-panel" key={index} id={"entry-" + index} open={saved === String(index) || undefined}>
          <summary>{entry.title}</summary>
          <form className="admin-edit-form" action={saveEntry.bind(null, module, String(index))}>
            <label>{module === "faq" ? "Question" : "Name"}<input name="title" defaultValue={entry.title} required maxLength={240} /></label>
            {module !== "partners" && <label>{module === "faq" ? "Answer" : "Review"}<textarea name="body" rows={5} defaultValue={entry.body} required maxLength={5000} /></label>}
            {module === "reviews" && <>
              <label>Role<input name="role" defaultValue={entry.role} required maxLength={250} /></label>
              <label>Rating<input name="rating" type="number" min={1} max={5} step={0.1} defaultValue={entry.rating} required /></label>
            </>}
            {module === "partners" && <label>Logo<select name="logo" defaultValue={entry.logo}>{partnerLogos.map(({ image }) => <option key={image}>{image}</option>)}</select></label>}
            <button type="submit" disabled={!enquiryDirectory()}>Save changes</button>
          </form>
        </details>
      ))}
    </div>
  );
}

function Directory({ entries }: { entries: { url: string; title: string }[] }) {
  return <ul className="admin-list">{entries.map(({ url, title }) => (
    <li key={url}><Link href={url} className="admin-panel"><div><strong>{title}</strong><small>{url}</small></div><span>Open ↗</span></Link></li>
  ))}</ul>;
}

export default async function ModulePage({ params, searchParams }: {
  params: Promise<{ module: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requireAdmin();
  const { module } = await params;
  const { saved, error } = await searchParams;
  if (module === "pages") notFound();
  const heading = adminModules.find(([slug]) => slug === module)?.[1];
  if (!heading) notFound();
  let content: React.ReactNode;

  switch (module) {
    case "services":
      content = divisionsData.map((division) => (
        <section key={division.slug}>
          <h2><Link href={"/services/" + division.slug}>{division.title} ↗</Link></h2>
          <Directory entries={division.services.flatMap((service) => {
            const url = getServicePagePath(division.slug, service.slug);
            return url ? [{ url, title: service.title }] : [];
          })} />
        </section>
      ));
      break;
    case "faq":
      content = <ContentEditor module={module} saved={saved} entries={(await editedFaq(publicFaqQuestions)).map((entry) => ({ title: entry.question, body: entry.answer }))} />;
      break;
    case "reviews":
      content = <ContentEditor module={module} saved={saved} entries={(await editedReviews()).map((entry) => ({ title: entry.name, body: entry.quote, role: entry.role, rating: entry.rating }))} />;
      break;
    case "partners":
      content = <ContentEditor module={module} saved={saved} entries={(await editedPartners(partnerLogos)).map((entry) => ({ title: entry.name, logo: entry.image }))} />;
      break;
    case "media": {
      const folders = ["technology-partners", "certificates", "home", "industries", "reviews"];
      const entries = await Promise.all(folders.map(async (folder) => ({
        folder,
        names: (await readdir(join(process.cwd(), "public", folder), { withFileTypes: true })).filter((entry) => entry.isFile() && /\.(avif|webp|png|jpe?g|gif|pdf)$/i.test(entry.name)).map((entry) => entry.name),
      })));
      content = entries.map(({ folder, names }) => <section key={folder}><h2>{folder.replaceAll("-", " ")}</h2>
        <Directory entries={names.map((name) => ({ title: name, url: "/" + folder + "/" + encodeURIComponent(name) }))} /></section>);
      break;
    }
    case "users":
      content = <div className="admin-panel"><strong>Site administrator</strong><p>{loginConfigured() ? "Password sign-in is configured." : "Sign-in is unavailable."}</p><p>This installation uses one administrator credential configured on the server.</p></div>;
      break;
    case "settings": {
      const { recentLimit } = await readContent("settings", { recentLimit: 5 });
      content = <form action={saveSettings} className="admin-panel admin-edit-form">
        <label>Recent enquiries shown on Overview<input type="number" name="recentLimit" min={1} max={20} required defaultValue={recentLimit} /></label>
        <button type="submit" disabled={!enquiryDirectory()}>Save settings</button>
      </form>;
      break;
    }
  }
  return (
    <div className="admin-overview">
      <h1>{heading}</h1>
      {saved !== undefined && <p role="status">Changes saved.</p>}
      {error && <p role="alert">Check the fields and try again.</p>}
      {content}
    </div>
  );
}
