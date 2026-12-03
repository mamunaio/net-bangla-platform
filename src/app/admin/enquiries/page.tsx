import Link from "next/link";
import { enquiryDirectory, listEnquiries, sources, statuses } from "@/lib/enquiries";
import { businessDate, followUpState } from "@/lib/crm";
import { EnquiryEmpty } from "../enquiry-empty";
import { EnquiryList } from "../enquiry-list";
import { requireAdmin } from "../session";

const pageSize = 20;
type Filters = { q?: string; stage?: string; source?: string; followUp?: string; page?: string };

export default async function EnquiriesPage({ searchParams }: { searchParams: Promise<Filters> }) {
  await requireAdmin();
  const filters = await searchParams;
  const query = typeof filters.q === "string" ? filters.q.trim().slice(0, 160) : "";
  const keyword = query.toLowerCase();
  const stage = statuses.find((value) => value === filters.stage) ?? "";
  const source = Object.keys(sources).find((value) => value === filters.source) ?? "";
  const followUp = ["today", "overdue", "upcoming"].find((value) => value === filters.followUp) ?? "";
  const directory = enquiryDirectory();
  const enquiries = directory ? await listEnquiries(directory) : [];
  const today = businessDate();
  const matches = enquiries.filter((lead) =>
    (!stage || lead.status === stage) &&
    (!source || lead.source === source) &&
    (!followUp || followUpState(lead, today) === followUp) &&
    (!keyword || [lead.name, lead.email, lead.subject, lead.assignee ?? ""].some((field) => field.toLowerCase().includes(keyword)))
  );
  const last = Math.max(1, Math.ceil(matches.length / pageSize));
  const requested = Number(filters.page);
  const current = Number.isSafeInteger(requested) ? Math.max(1, Math.min(last, requested)) : 1;
  const href = (page: number) => "/admin/enquiries?" + new URLSearchParams({ q: query, stage, source, followUp, page: String(page) });

  return (
    <div className="admin-overview">
      <header className="admin-page-heading"><div><h1>Enquiries</h1><p>Manage website leads and track follow-ups.</p></div></header>
      {!directory ? <p>Enquiry storage has not been configured.</p> : <>
        <form action="/admin/enquiries" method="get" className="admin-panel admin-crm-filters" key={[query, stage, source, followUp].join("|")}>
          <label>Search leads<input type="search" name="q" defaultValue={query} maxLength={160} placeholder="Name, email, subject or assignee" /></label>
          <label>Stage<select name="stage" defaultValue={stage}><option value="">All stages</option>{statuses.map((value) => <option key={value}>{value}</option>)}</select></label>
          <label>Source<select name="source" defaultValue={source}><option value="">All sources</option>{Object.entries(sources).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          <label>Follow-up<select name="followUp" defaultValue={followUp}><option value="">Any date</option><option value="today">Due today</option><option value="overdue">Overdue</option><option value="upcoming">Upcoming</option></select></label>
          <button type="submit">Filter</button>
          {(query || stage || source || followUp) && <Link href="/admin/enquiries">Clear filters</Link>}
        </form>
        {matches.length > 0 ? <>
          <p className="admin-crm-results">{matches.length} {matches.length === 1 ? "lead" : "leads"}</p>
          <EnquiryList enquiries={matches.slice((current - 1) * pageSize, current * pageSize)} showFollowUp />
          {last > 1 && <nav className="admin-crm-pagination" aria-label="Lead pages">
            {current > 1 && <Link href={href(current - 1)}>Previous</Link>}
            <span>Page {current} of {last}</span>
            {current < last && <Link href={href(current + 1)}>Next</Link>}
          </nav>}
        </> : enquiries.length ? <p className="admin-empty">No leads match these filters.</p> : <EnquiryEmpty />}
      </>}
    </div>
  );
}
