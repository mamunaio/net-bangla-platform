import { readContent } from "@/lib/admin-content";
import Link from "next/link";
import { ArrowUpRight, Bot, CircleCheck, Clock3, Inbox } from "lucide-react";
import { EnquiryEmpty } from "./enquiry-empty";
import { enquiryDirectory, listEnquiries } from "@/lib/enquiries";
import { EnquiryList } from "./enquiry-list";
import { can, canSeeLead } from "@/lib/roles";
import { requireUser } from "./session";
import { AdminShell } from "./shell";

import { businessDate, closedStages, followUpState } from "@/lib/crm";

async function Overview() {
  const user = await requireUser();
  const directory = enquiryDirectory();
  const enquiries = directory ? (await listEnquiries(directory)).filter((lead) => canSeeLead(user, lead)) : [];
  const { recentLimit } = await readContent("settings", { recentLimit: 5 });
  const today = businessDate();
  const followUps = enquiries.filter((lead) => followUpState(lead, today) === "today");
  const overdue = enquiries.filter((lead) => followUpState(lead, today) === "overdue");
  const attention = enquiries.filter((lead) => lead.status === "New" && !lead.insight?.spam &&
    (lead.insight?.needsHuman || lead.insight?.priority === "High" || lead.emails?.some((email) => email.status !== "sent")));
  const aiReplies = enquiries.reduce((count, lead) => count + (lead.emails?.filter((email) => email.by === "AI" && email.status === "sent").length ?? 0), 0);
  const unassigned = enquiries.filter((lead) => !lead.assignee && !closedStages.has(lead.status) && !lead.insight?.spam).length;
  const metrics = [
    { label: "New leads", count: enquiries.filter((lead) => lead.status === "New" && !lead.insight?.spam).length, Icon: Inbox },
    { label: "Active leads", count: enquiries.filter((lead) => lead.status !== "New" && !closedStages.has(lead.status)).length, Icon: Clock3 },
    { label: "Won", count: enquiries.filter((lead) => lead.status === "Won").length, Icon: CircleCheck },
    { label: "AI replies sent", count: aiReplies, Icon: Bot },
  ];

  return (
    <div className="admin-overview">
      <header className="admin-page-heading"><div><h1>Overview</h1><p>{can(user, "leads.all") ? "Track website enquiries and follow-ups." : "Leads assigned to you and their follow-ups."}</p></div></header>
      {directory ? (
        <dl className="admin-overview-stats">
          {metrics.map(({ label, count, Icon }, index) => {
            return (
            <div key={label} className="admin-panel">
              <dt><span className="admin-metric-icon" data-tone={index}><Icon size={19} aria-hidden="true" /></span><div>{label}</div></dt>
              <dd>{count}</dd>
            </div>
            );
          })}
        </dl>
      ) : <p>Enquiry storage has not been configured.</p>}

      {directory && <section className="admin-panel admin-crm-followups" aria-labelledby="follow-ups-title">
        <h2 id="follow-ups-title">Follow-ups</h2>
        <Link href="/admin/enquiries?followUp=today"><strong>{followUps.length}</strong> Due today</Link>
        <Link href="/admin/enquiries?followUp=overdue"><strong>{overdue.length}</strong> Overdue</Link>
        {can(user, "leads.assign") && <Link href="/admin/enquiries?owner=none"><strong>{unassigned}</strong> Not assigned</Link>}
      </section>}
      {attention.length > 0 && <section aria-labelledby="attention-title" className="admin-attention">
        <h2 id="attention-title">Needs your attention ({attention.length})</h2>
        <EnquiryList enquiries={attention.slice(0, recentLimit)} />
      </section>}
      <section aria-labelledby="recent-enquiries-title">
        <div className="admin-overview-heading">
          <h2 id="recent-enquiries-title">Recent enquiries</h2>
          <Link href="/admin/enquiries">View all enquiries <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        {enquiries.length > 0 ? <EnquiryList enquiries={enquiries.slice(0, recentLimit)} /> :
          directory && <EnquiryEmpty />}
      </section>
    </div>
  );
}

export default function AdminPage() {
  return <AdminShell><Overview /></AdminShell>;
}
