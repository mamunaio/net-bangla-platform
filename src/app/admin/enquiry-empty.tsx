import { Inbox } from "lucide-react";

export function EnquiryEmpty() {
  return (
    <div className="admin-empty">
      <span className="admin-metric-icon"><Inbox size={21} aria-hidden="true" /></span>
      <strong>No enquiries yet</strong>
      <p>Submissions from the website will appear here.</p>
    </div>
  );
}
