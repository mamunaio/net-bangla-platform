"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeContent } from "@/lib/admin-content";
import { aiConfigured, logAiError } from "@/lib/ai/client";
import { analyseLead, sendStaffReply } from "@/lib/ai/autopilot";
import { readAssistantSettings, replyModes, writeAssistantSettings, type AssistantSettings } from "@/lib/ai/settings";
import { canSeeLead, type Permission } from "@/lib/roles";
import { enquiryDirectory, logActivity, readEnquiry, statuses, updateEnquiry } from "@/lib/enquiries";
import { mailConfigured } from "@/lib/mail";
import { requireUser } from "./session";

async function findLead(id: string, permission: Permission) {
  const user = await requireUser(permission);
  const directory = enquiryDirectory();
  const lead = directory ? await readEnquiry(directory, id) : null;
  return directory && lead && canSeeLead(user, lead) ? { directory, lead, user } : null;
}

export async function moveLead(id: string, stage: string): Promise<boolean> {
  const found = await findLead(id, "leads.edit");
  const status = statuses.find((value) => value === stage);
  if (!found || !status) return false;
  const moved = await updateEnquiry(found.directory, id, (lead) => logActivity({ ...lead, status }, found.user.name, [lead.status !== status && `Stage changed from ${lead.status} to ${status}`]));
  revalidatePath("/admin/pipeline");
  return moved;
}

/** Writes a reply for staff to edit, and refreshes the AI briefing. */
export async function draftReply(id: string, instruction: string): Promise<{ text?: string; error?: string }> {
  const found = await findLead(id, "leads.reply");
  if (!found) return { error: "This lead could not be found." };
  if (!aiConfigured()) return { error: "Add the AI key on the server to use this." };
  try {
    const { guidance } = await readAssistantSettings();
    const result = await analyseLead(found.lead, guidance, String(instruction).slice(0, 500));
    if (!result) return { error: "The AI could not write a reply for this lead." };
    await updateEnquiry(found.directory, id, (lead) => ({ ...lead, insight: result.insight }));
    revalidatePath("/admin/enquiries/" + id);
    return { text: result.reply };
  } catch (error) {
    logAiError("draft-reply", error);
    return { error: "The AI service did not answer. Please try again." };
  }
}

export async function sendReply(id: string, text: string): Promise<{ error?: string }> {
  const found = await findLead(id, "leads.reply");
  if (!found) return { error: "This lead could not be found." };
  if (!mailConfigured()) return { error: "Add the mail settings on the server to send email." };
  const body = String(text).trim();
  if (!body || body.length > 5000) return { error: "Write a reply of up to 5,000 characters." };
  const sent = await sendStaffReply(found.directory, found.lead, body, found.user.name);
  revalidatePath("/admin/enquiries/" + id);
  return sent ? {} : { error: "The mail server did not accept this email. It has not been sent." };
}

export async function saveAssistant(data: FormData) {
  await requireUser("settings");
  const replyMode = String(data.get("replyMode")) as AssistantSettings["replyMode"];
  const guidance = String(data.get("guidance") ?? "").trim();
  if (!enquiryDirectory() || !Object.hasOwn(replyModes, replyMode) || guidance.length > 6000) redirect("/admin/assistant?error=1");
  await writeAssistantSettings({ chat: data.has("chat"), notify: data.has("notify"), replyMode, guidance });
  redirect("/admin/assistant?saved=1");
}

export async function saveSettings(data: FormData) {
  await requireUser("settings");
  const recentLimit = Number(data.get("recentLimit"));
  if (!enquiryDirectory() || !Number.isInteger(recentLimit) || recentLimit < 1 || recentLimit > 20) redirect("/admin/settings?error=1");
  await writeContent("settings", { recentLimit });
  redirect("/admin/settings?saved=1");
}
