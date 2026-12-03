import Link from "next/link";
import { sources, type Enquiry } from "@/lib/enquiries";

export function EnquiryList({ enquiries, showFollowUp = false }: { enquiries: Enquiry[]; showFollowUp?: boolean }) {
  return (
    <ul className="admin-list">
      {enquiries.map((entry) => (
        <li key={entry.id}>
          <Link href={"/admin/enquiries/" + entry.id} className="admin-panel">
            <div><strong>{entry.subject}</strong><small>{entry.name} · {sources[entry.source]}{entry.assignee && " · " + entry.assignee}</small>{showFollowUp && entry.followUpDate && <small>Follow-up <time dateTime={entry.followUpDate}>{entry.followUpDate}</time></small> }</div>
            <span className="admin-status">{entry.status}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
