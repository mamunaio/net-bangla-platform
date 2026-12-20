import { type Enquiry } from "./enquiries";

export const closedStages = new Set(["Resolved", "Won", "Lost"]);

export function businessDate() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export function followUpState(entry: Enquiry, today: string) {
  if (!entry.followUpDate || closedStages.has(entry.status)) return null;
  if (entry.followUpDate < today) return "overdue";
  return entry.followUpDate === today ? "today" : "upcoming";
}

export function validFollowUp(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + "T00:00:00Z");
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

const dhakaTime = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });

/** Shown in Dhaka time, for example "20 Dec 2026, 1:36 am". */
export function showTime(value: string) {
  return dhakaTime.format(new Date(value));
}
