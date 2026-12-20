import Link from "next/link";
import { notFound } from "next/navigation";
import { enquiryDirectory, listEnquiries, readEnquiry, sources, statuses } from "@/lib/enquiries";
import { aiConfigured } from "@/lib/ai/client";
import { mailConfigured } from "@/lib/mail";
import { addLeadNote, saveLead } from "../../actions";
import { EnquiryList } from "../../enquiry-list";
import { ReplyComposer } from "./composer";
import { can, canSeeLead } from "@/lib/roles";
import { listUsers } from "@/lib/users";
import { showTime } from "@/lib/crm";
import { requireUser } from "../../session";

export default async function EnquiryDetails({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const { saved, error } = await searchParams;
  const directory = enquiryDirectory();
  if (!directory) notFound();
  const entry = await readEnquiry(directory, id);
  if (!entry || !canSeeLead(user, entry)) notFound();
  const editable = can(user, "leads.edit");
  const people = can(user, "leads.assign") ? (await listUsers()).filter((person) => person.active) : null;
  const related = (await listEnquiries(directory)).filter((lead) =>
    lead.id !== id && canSeeLead(user, lead) && lead.email.toLowerCase() === entry.email.toLowerCase()
  );

  const emails = (entry.emails ?? []).filter((email) => email.status !== "draft");

  return (
    <div className="admin-overview">
      <Link href="/admin/enquiries" className="admin-back">← All enquiries</Link>
      <header className="admin-page-heading"><div><h1>{entry.subject}</h1><p>{sources[entry.source]} · {entry.name}</p></div><span className="admin-status">{entry.status}</span></header>
      {saved && <p className="admin-crm-results" role="status">{saved === "note" ? "Note added." : "Lead updated."}</p>}
      {error && <p className="admin-form-alert" role="alert">{error === "note" ? "Enter a note up to 2,000 characters." : "Check the stage, assignee and follow-up date."}</p>}
      {entry.insight && <section className="admin-panel admin-insight" aria-labelledby="insight-title">
        <h2 id="insight-title">AI briefing</h2>
        <p>{entry.insight.summary}</p>
        <div className="admin-tags">
          <span className="admin-status" data-priority={entry.insight.priority}>{entry.insight.priority} priority</span>
          <span className="admin-status">{entry.insight.category}</span>
          {entry.insight.needsHuman && <span className="admin-status" data-priority="High">Needs a person</span>}
          {entry.insight.spam && <span className="admin-status" data-priority="High">Looks like spam</span>}
        </div>
        {entry.insight.nextStep && <p><strong>Suggested next step:</strong> {entry.insight.nextStep}</p>}
      </section>}
      <div className="admin-crm-detail-grid">
        <section className="admin-panel">
          <h2>Enquiry details</h2>
          <dl className="admin-details">
            <div><dt>Name</dt><dd>{entry.name}</dd></div>
            <div><dt>Email</dt><dd><a href={"mailto:" + entry.email}>{entry.email}</a></dd></div>
            <div><dt>Received (Dhaka time)</dt><dd><time dateTime={entry.receivedAt}>{showTime(entry.receivedAt)}</time></dd></div>
          </dl>
          <h2>Message</h2>
          <p className="admin-message">{entry.message}</p>
          {entry.transcript && <details className="admin-transcript"><summary>Chat with the AI assistant</summary>
            <ol>{entry.transcript.map((turn, index) => <li key={index}><strong>{turn.role === "user" ? "Visitor" : "AI assistant"}</strong><p className="admin-message">{turn.text}</p></li>)}</ol>
          </details>}
        </section>
        <section className="admin-panel">
          <h2>Lead management</h2>
          {!editable ? <dl className="admin-details">
            <div><dt>Stage</dt><dd>{entry.status}</dd></div>
            <div><dt>Assigned to</dt><dd>{entry.assignee || "Nobody"}</dd></div>
            <div><dt>Next follow-up</dt><dd>{entry.followUpDate || "Not set"}</dd></div>
          </dl> : <form key={[entry.status, entry.assignee, entry.followUpDate].join("|")} action={saveLead.bind(null, id)} className="admin-edit-form">
            <label>Stage<select name="status" defaultValue={entry.status}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label>
            {people ? <label>Assigned to<select name="assigneeId" defaultValue={people.some((person) => person.id === entry.assigneeId) ? entry.assigneeId : entry.assignee ? "keep" : ""}>
              <option value="">Nobody</option>
              {entry.assignee && !people.some((person) => person.id === entry.assigneeId) && <option value="keep">{entry.assignee} (no active account)</option>}
              {people.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}
            </select></label> : <p className="admin-crm-results">Assigned to {entry.assignee || "nobody"}</p>}
            <label>Next follow-up<input name="followUpDate" type="date" defaultValue={entry.followUpDate ?? ""} /></label>
            <button type="submit">Save lead</button>
          </form>}
          {entry.activity && <details className="admin-transcript"><summary>Change history</summary>
            <ol>{[...entry.activity].reverse().map((event, index) => <li key={index}><strong>{showTime(event.createdAt)} · {event.by}</strong><p>{event.text}</p></li>)}</ol>
          </details>}
        </section>
      </div>
      <section className="admin-panel admin-crm-notes">
        <h2>Email</h2>
        {emails.length > 0 && <ol className="admin-crm-note-list">{emails.map((email) => (
          <li key={email.id}><time dateTime={email.createdAt}>{showTime(email.createdAt)} · {email.by === "AI" ? "AI" : email.name ?? "Staff"}{email.status === "failed" && " · Not delivered"}</time><p className="admin-message">{email.text}</p></li>
        ))}</ol>}
        {emails.length === 0 && !can(user, "leads.reply") && <p className="admin-crm-results">No emails yet.</p>}
        {can(user, "leads.reply") && <ReplyComposer id={id} to={entry.email} draft={entry.emails?.findLast((email) => email.status === "draft")?.text ?? ""} canDraft={aiConfigured()} canSend={mailConfigured()} />}
      </section>
      <section className="admin-panel admin-crm-notes">
        <h2>Internal notes</h2>
        {editable && <form action={addLeadNote.bind(null, id)} className="admin-edit-form">
          <label>New note<textarea name="note" rows={3} maxLength={2000} required /></label>
          <button type="submit">Add note</button>
        </form>}
        {entry.notes?.length ? <ol className="admin-crm-note-list">{[...entry.notes].reverse().map((note) => (
          <li key={note.id}><time dateTime={note.createdAt}>{showTime(note.createdAt)}{note.by && " · " + note.by}</time><p className="admin-message">{note.text}</p></li>
        ))}</ol> : <p className="admin-crm-results">No notes yet.</p>}
      </section>
      {related.length > 0 && <section><h2>Other enquiries from this email</h2><EnquiryList enquiries={related} /></section>}
    </div>
  );
}
