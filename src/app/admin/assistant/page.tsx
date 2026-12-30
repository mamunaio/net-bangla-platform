import { aiConfigured } from "@/lib/ai/client";
import { readAssistantSettings, replyModes } from "@/lib/ai/settings";
import { enquiryDirectory } from "@/lib/enquiries";
import { mailConfigured } from "@/lib/mail";
import { saveAssistant } from "../crm-actions";
import { requireUser } from "../session";

export default async function AssistantPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireUser("settings");
  const { saved, error } = await searchParams;
  const settings = await readAssistantSettings();
  const ready = [
    { label: "AI service", on: aiConfigured(), off: "Set OPENROUTER_API_KEY on the server. Until then the chat is hidden and leads are not analysed." },
    { label: "Email sending", on: mailConfigured(), off: "Set SMTP_HOST, SMTP_USER and SMTP_PASSWORD on the server. Until then no email is sent." },
    { label: "Lead storage", on: Boolean(enquiryDirectory()), off: "Set ENQUIRIES_DATA_DIR on the server." },
  ];
  return (
    <div className="admin-overview">
      <header className="admin-page-heading"><div><h1>AI assistant</h1><p>Control the website chat and automatic email replies.</p></div></header>
      {saved && <p className="admin-crm-results" role="status">Settings saved.</p>}
      {error && <p className="admin-form-alert" role="alert">Settings were not saved. Keep the guidance under 6,000 characters.</p>}
      <ul className="admin-ready">
        {ready.map(({ label, on, off }) => (
          <li key={label} className="admin-panel"><div><strong>{label}</strong><span className="admin-status" data-priority={on ? "Ready" : "High"}>{on ? "Ready" : "Not set up"}</span></div>{!on && <p>{off}</p>}</li>
        ))}
      </ul>
      <form action={saveAssistant} className="admin-panel admin-edit-form">
        <label className="admin-checkbox"><input type="checkbox" name="chat" defaultChecked={settings.chat} /> Show the AI chat on the website</label>
        <label className="admin-checkbox"><input type="checkbox" name="notify" defaultChecked={settings.notify} /> Email our team about each new lead</label>
        <label>First email reply to a new enquiry
          <select name="replyMode" defaultValue={settings.replyMode}>{Object.entries(replyModes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
          <small>One customer address receives at most five automatic emails a day.</small>
        </label>
        <label>Extra facts and rules for the AI
          <textarea name="guidance" rows={10} maxLength={6000} defaultValue={settings.guidance} placeholder={"Office hours: …\nMeetings: …\nDo not offer: …"} />
          <small>Customers may see anything written here in a reply. Do not enter private information. The AI already knows the services and FAQ published on the website.</small>
        </label>
        <button type="submit" disabled={!enquiryDirectory()}>Save settings</button>
      </form>
    </div>
  );
}
