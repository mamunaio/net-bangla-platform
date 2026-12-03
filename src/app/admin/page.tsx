import { readContent } from "@/lib/admin-content";
import Link from "next/link";
import { ArrowUpRight, CircleCheck, Clock3, Inbox } from "lucide-react";
import { EnquiryEmpty } from "./enquiry-empty";
import { enquiryDirectory, listEnquiries } from "@/lib/enquiries";
import { EnquiryList } from "./enquiry-list";
import { requireAdmin } from "./session";
import { AdminShell } from "./shell";

import { businessDate, closedStages, followUpState } from "@/lib/crm";

async function Overview() {
  await requireAdmin();
  const directory = enquiryDirectory();
  const enquiries = directory ? await listEnquiries(directory) : [];
  const { recentLimit } = await readContent("settings", { recentLimit: 5 });
  const today = businessDate();
  const followUps = enquiries.filter((lead) => followUpState(lead, today) === "today");
  const overdue = enquiries.filter((lead) => followUpState(lead, today) === "overdue");
  const metrics = [
    { label: "New leads", count: enquiries.filter((lead) => lead.status === "New").length, Icon: Inbox },
    { label: "Active leads", count: enquiries.filter((lead) => lead.status !== "New" && !closedStages.has(lead.status)).length, Icon: Clock3 },
    { label: "Won", count: enquiries.filter((lead) => lead.status === "Won").length, Icon: CircleCheck },
  ];

  return (
    <div className="admin-overview">
      <header className="admin-page-heading"><div><h1>Overview</h1><p>Track website enquiries and follow-ups.</p></div></header>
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
