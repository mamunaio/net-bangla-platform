import { createHash } from "node:crypto";
import Link from "next/link";
import { notFound } from "next/navigation";
import { editablePages, isEditablePage, layouts, spacingOptions, themes } from "@/content/page-editor";
import { enquiryDirectory } from "@/lib/enquiries";
import { readEditorPage } from "@/lib/page-editor";
import { AdminShell } from "../../shell";
import { requireAdmin } from "../../session";
import { publishHero, restoreHero, saveHero } from "../editor-actions";

type Props = { params: Promise<{ page: string }>; searchParams: Promise<{ error?: string; saved?: string; viewport?: string }> };

async function Editor({ params, searchParams }: Props) {
  await requireAdmin();
  const { page } = await params;
  if (!isEditablePage(page)) notFound();
  const query = await searchParams;
  const mobile = query.viewport === "mobile";
  const model = editablePages[page];
  const { draft, published, versions } = await readEditorPage(page);
  const editor = "/admin/pages/" + page;
  const configured = Boolean(enquiryDirectory());
  const fixedDesign = page === "home";
  const messages = { draft: "Draft saved. The public page is unchanged.", published: "Hero published.", restored: "Published hero restored." };
  return (
    <div className="admin-overview admin-page-editor">
      <Link href="/admin/pages">← Pages</Link>
      <header className="admin-page-heading">
        <div><h1>{model.label}</h1><p>Hero section</p></div>
        <Link href={model.path} target="_blank">View public page ↗</Link>
      </header>
      {!configured && <p role="alert">Page editor storage has not been configured.</p>}
      {query.saved && <p role="status">{messages[query.saved as keyof typeof messages]}</p>}
      {query.error && <p role="alert">{query.error === "image" ? "Choose a PNG, JPG or WebP image up to 750 KB." : "Check the fields. The button must use a site path or section anchor."}</p>}
      <form className="admin-panel admin-edit-form" action={saveHero.bind(null, page)}>
        <h2>Content</h2>
        <label>Headline<input name="title" defaultValue={draft.title} maxLength={140} required /></label>
        <label>Highlighted text<input name="highlight" defaultValue={draft.highlight} maxLength={100} /></label>
        <label>Description<textarea name="description" rows={6} defaultValue={draft.description} maxLength={600} required />{fixedDesign && <small>Separate paragraphs with a blank line. The first paragraph appears above the buttons.</small>}</label>
        {fixedDesign ? <>
          <input type="hidden" name="image" value={draft.image} />
          <input type="hidden" name="alt" value={draft.alt} />
        </> : <>
          <label>Image path<input name="image" defaultValue={draft.image} maxLength={180} required /></label>
          <label>Upload replacement image<input name="upload" type="file" accept="image/png,image/jpeg,image/webp" /><small>PNG, JPG or WebP · up to 750 KB</small></label>
          <label>Image alt text<input name="alt" defaultValue={draft.alt} maxLength={200} /></label>
        </>}
        <div className="admin-editor-fields">
          <label>Button text<input name="ctaLabel" defaultValue={draft.ctaLabel} maxLength={50} required /></label>
          <label>Button link<input name="ctaHref" defaultValue={draft.ctaHref} maxLength={200} required /></label>
        </div>
        {fixedDesign ? <>
          <p>The home hero keeps the standard site design. Only its text and button can be changed.</p>
          <input type="hidden" name="layout" value={draft.layout} />
          <input type="hidden" name="theme" value={draft.theme} />
          <input type="hidden" name="spacing" value={draft.spacing} />
          {draft.mobileImageFirst && <input type="hidden" name="mobileImageFirst" value="on" />}
        </> : <>
          <h2>Design</h2>
          <div className="admin-editor-fields">
            <label>Layout<select name="layout" defaultValue={draft.layout}>{layouts.map((value) => <option key={value}>{value}</option>)}</select></label>
            <label>Theme<select name="theme" defaultValue={draft.theme}>{themes.map((value) => <option key={value}>{value}</option>)}</select></label>
            <label>Spacing<select name="spacing" defaultValue={draft.spacing}>{spacingOptions.map((value) => <option key={value}>{value}</option>)}</select></label>
          </div>
          <label className="admin-editor-checkbox"><input type="checkbox" name="mobileImageFirst" defaultChecked={draft.mobileImageFirst} /> Show image first on mobile</label>
        </>}
        <button type="submit" disabled={!configured}>Save draft</button>
      </form>
      <section>
        <div className="admin-overview-heading">
          <h2>Draft preview</h2>
          <nav className="admin-preview-controls" aria-label="Preview size">
            <Link href={editor + "#draft-preview"} aria-current={!mobile ? "true" : undefined}>Desktop</Link>
            <Link href={editor + "?viewport=mobile#draft-preview"} aria-current={mobile ? "true" : undefined}>Mobile</Link>
          </nav>
        </div>
        <p>Save the draft to update the preview.</p>
        <iframe id="draft-preview" className="admin-preview-frame" data-mobile={mobile} title={model.label + " hero draft"} src={editor + "/preview?revision=" + createHash("sha256").update(JSON.stringify(draft)).digest("hex").slice(0, 16)} />
        <form action={publishHero.bind(null, page)}><button type="submit" disabled={!configured}>Publish saved draft</button></form>
      </section>
      <section>
        <h2>Version history</h2>
        <p>{published ? "A managed hero is live." : "The original hero is live."}</p>
        <ul className="admin-list admin-versions">
          {versions.map((version) => (
            <li className="admin-panel" key={version.id}>
              <div><strong>{version.hero.title}</strong><small>{version.createdAt.slice(0, 16).replace("T", " ")} UTC</small></div>
              <form action={restoreHero.bind(null, page, version.id)}><button type="submit">Restore</button></form>
            </li>
          ))}
          {published && <li className="admin-panel"><strong>Original site hero</strong><form action={restoreHero.bind(null, page, "original")}><button type="submit">Restore original</button></form></li>}
        </ul>
      </section>
    </div>
  );
}

export default function EditorPage(props: Props) {
  return <AdminShell><Editor {...props} /></AdminShell>;
}
