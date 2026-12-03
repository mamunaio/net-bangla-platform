import Link from "next/link";
import { notFound } from "next/navigation";
import { enquiryDirectory, listEnquiries, readEnquiry, sources, statuses } from "@/lib/enquiries";
import { addLeadNote, saveLead } from "../../actions";
import { EnquiryList } from "../../enquiry-list";
import { requireAdmin } from "../../session";

export default async function EnquiryDetails({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const { saved, error } = await searchParams;
  const directory = enquiryDirectory();
  if (!directory) notFound();
  const entry = await readEnquiry(directory, id);
  if (!entry) notFound();
  const related = (await listEnquiries(directory)).filter((lead) =>
    lead.id !== id && lead.email.toLowerCase() === entry.email.toLowerCase()
  );

  return (
    <div className="admin-overview">
      <Link href="/admin/enquiries" className="admin-back">← All enquiries</Link>
      <header className="admin-page-heading"><div><h1>{entry.subject}</h1><p>{sources[entry.source]} · {entry.name}</p></div><span className="admin-status">{entry.status}</span></header>
      {saved && <p className="admin-crm-results" role="status">{saved === "note" ? "Note added." : "Lead updated."}</p>}
      {error && <p className="admin-form-alert" role="alert">{error === "note" ? "Enter a note up to 2,000 characters." : "Check the stage, assignee and follow-up date."}</p>}
      <div className="admin-crm-detail-grid">
        <section className="admin-panel">
          <h2>Enquiry details</h2>
          <dl className="admin-details">
            <div><dt>Name</dt><dd>{entry.name}</dd></div>
            <div><dt>Email</dt><dd><a href={"mailto:" + entry.email}>{entry.email}</a></dd></div>
            <div><dt>Received (UTC)</dt><dd><time dateTime={entry.receivedAt}>{entry.receivedAt.slice(0, 16).replace("T", " ")}</time></dd></div>
          </dl>
          <h2>Message</h2>
          <p className="admin-message">{entry.message}</p>
        </section>
        <section className="admin-panel">
          <h2>Lead management</h2>
          <form action={saveLead.bind(null, id)} className="admin-edit-form">
            <label>Stage<select name="status" defaultValue={entry.status}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label>
            <label>Assignee<input name="assignee" defaultValue={entry.assignee ?? ""} maxLength={120} placeholder="Team member name" /></label>
            <label>Next follow-up<input name="followUpDate" type="date" defaultValue={entry.followUpDate ?? ""} /></label>
            <button type="submit">Save lead</button>
          </form>
        </section>
      </div>
      <section className="admin-panel admin-crm-notes">
        <h2>Internal notes</h2>
        <form action={addLeadNote.bind(null, id)} className="admin-edit-form">
          <label>New note<textarea name="note" rows={3} maxLength={2000} required /></label>
          <button type="submit">Add note</button>
        </form>
        {entry.notes?.length ? <ol className="admin-crm-note-list">{[...entry.notes].reverse().map((note) => (
          <li key={note.id}><time dateTime={note.createdAt}>{note.createdAt.slice(0, 16).replace("T", " ")} UTC</time><p className="admin-message">{note.text}</p></li>
        ))}</ol> : <p className="admin-crm-results">No notes yet.</p>}
      </section>
      {related.length > 0 && <section><h2>Other enquiries from this email</h2><EnquiryList enquiries={related} /></section>}
    </div>
  );
}
