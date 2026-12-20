import { readContent } from "@/lib/admin-content";
import { enquiryDirectory } from "@/lib/enquiries";
import { saveSettings } from "../crm-actions";
import { requireUser } from "../session";

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireUser("settings");
  const { saved, error } = await searchParams;
  const { recentLimit } = await readContent("settings", { recentLimit: 5 });
  return (
    <div className="admin-overview">
      <header className="admin-page-heading"><div><h1>Settings</h1><p>Choose how the dashboard shows your leads.</p></div></header>
      {saved && <p className="admin-crm-results" role="status">Settings saved.</p>}
      {error && <p className="admin-form-alert" role="alert">Enter a number from 1 to 20.</p>}
      <form action={saveSettings} className="admin-panel admin-edit-form">
        <label>Enquiries shown on Overview<input type="number" name="recentLimit" min={1} max={20} required defaultValue={recentLimit} /></label>
        <button type="submit" disabled={!enquiryDirectory()}>Save settings</button>
      </form>
    </div>
  );
}
