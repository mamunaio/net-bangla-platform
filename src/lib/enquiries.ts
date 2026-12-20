import { randomUUID } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { isAbsolute, join } from "node:path";
import { replaceFile } from "./replace-file";

export const sources = {
  contact: "Contact",
  sales: "Sales Enquiry",
  quotation: "Quotation",
  website: "Website",
  chat: "AI assistant",
} as const;

export const statuses = ["New", "In progress", "Qualified", "Proposal", "Won", "Lost", "Resolved"] as const;
export type EnquiryStatus = (typeof statuses)[number];
type Submission = {
  name: string;
  email: string;
  subject: string;
  message: string;
  source: keyof typeof sources;
};
export type ChatTurn = { role: "user" | "assistant"; text: string };
export type LeadInsight = {
  summary: string;
  category: string;
  priority: "High" | "Normal" | "Low";
  nextStep: string;
  needsHuman: boolean;
  spam: boolean;
  createdAt: string;
};
export type LeadEmail = {
  id: string;
  createdAt: string;
  by: "AI" | "Staff";
  /** Who sent it, for staff emails. */
  name?: string;
  text: string;
  status: "sent" | "failed" | "draft";
};
export type LeadNote = { id: string; createdAt: string; by?: string; text: string };
export type LeadEvent = { createdAt: string; by: string; text: string };
export type Enquiry = Submission & {
  id: string;
  receivedAt: string;
  status: EnquiryStatus;
  assignee?: string;
  /** Account id. Older leads can have only a typed name. */
  assigneeId?: string;
  followUpDate?: string;
  notes?: LeadNote[];
  transcript?: ChatTurn[];
  insight?: LeadInsight;
  emails?: LeadEmail[];
  activity?: LeadEvent[];
};

const idPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

export function enquiryDirectory() {
  const directory = process.env.ENQUIRIES_DATA_DIR;
  return directory && isAbsolute(directory) ? directory : undefined;
}

async function save(directory: string, enquiry: Enquiry) {
  const temp = join(directory, randomUUID() + ".tmp");
  await mkdir(directory, { recursive: true, mode: 0o700 });
  try {
    await writeFile(temp, JSON.stringify(enquiry), { flag: "wx", mode: 0o600 });
    await replaceFile(temp, join(directory, enquiry.id + ".json"));
  } finally {
    await rm(temp, { force: true });
  }
}

export async function recordEnquiry(directory: string, submission: Submission & { transcript?: ChatTurn[] }) {
  const id = randomUUID();
  await save(directory, {
    ...submission,
    id,
    receivedAt: new Date().toISOString(),
    status: "New",
  });
  return id;
}

export async function readEnquiry(directory: string, id: string): Promise<Enquiry | null> {
  if (!idPattern.test(id)) return null;
  try {
    return JSON.parse(await readFile(join(directory, id + ".json"), "utf8")) as Enquiry;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export async function listEnquiries(directory: string) {
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const names = await readdir(directory);
  const enquiries = await Promise.all(names.filter((name) => name.endsWith(".json")).map((name) => readEnquiry(directory, name.slice(0, -5))));
  return enquiries.filter((entry) => entry !== null).sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
}

const leadWrites = new Map<string, Promise<boolean>>();

export async function updateEnquiry(directory: string, id: string, update: (lead: Enquiry) => Enquiry) {
  if (!idPattern.test(id)) return false;
  const previous = leadWrites.get(id) ?? Promise.resolve(false);
  const operation = previous.catch(() => false).then(async () => {
    const lead = await readEnquiry(directory, id);
    if (!lead) return false;
    await save(directory, update(lead));
    return true;
  });
  leadWrites.set(id, operation);
  try {
    return await operation;
  } finally {
    if (leadWrites.get(id) === operation) leadWrites.delete(id);
  }
}

/** Records who changed what. Empty entries are skipped. */
export function logActivity(lead: Enquiry, by: string, texts: (string | false)[]): Enquiry {
  const createdAt = new Date().toISOString();
  const events = texts.filter((text) => text !== false).map((text) => ({ createdAt, by, text }));
  return events.length ? { ...lead, activity: [...(lead.activity ?? []), ...events] } : lead;
}
