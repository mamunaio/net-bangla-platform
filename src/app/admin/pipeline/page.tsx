import Link from "next/link";
import { businessDate, followUpState } from "@/lib/crm";
import { enquiryDirectory, listEnquiries, sources } from "@/lib/enquiries";
import { can, canSeeLead } from "@/lib/roles";
import { requireUser } from "../session";
import { PipelineBoard } from "./board";

export default async function PipelinePage() {
  const user = await requireUser();
  const directory = enquiryDirectory();
  const leads = directory ? (await listEnquiries(directory)).filter((lead) => canSeeLead(user, lead)) : [];
  const editable = can(user, "leads.edit");
  const today = businessDate();
  return (
    <div className="admin-overview admin-wide">
      <header className="admin-page-heading">
        <div><h1>Pipeline</h1><p>{editable ? "Drag a lead to another stage, or use the stage menu on the card." : "Leads by stage."}</p></div>
        <Link href="/admin/enquiries">Search and filter leads</Link>
      </header>
      {!directory ? <p>Enquiry storage has not been configured.</p> : (
        <PipelineBoard editable={editable} leads={leads.filter((lead) => !lead.insight?.spam).map((lead) => ({
          id: lead.id,
          name: lead.name,
          subject: lead.subject,
          source: sources[lead.source],
          status: lead.status,
          assignee: lead.assignee ?? "",
          priority: lead.insight?.priority ?? "",
          summary: lead.insight?.summary ?? "",
          overdue: followUpState(lead, today) === "overdue",
        }))} />
      )}
    </div>
  );
}
