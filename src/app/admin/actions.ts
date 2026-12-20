"use server";

import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { validFollowUp } from "@/lib/crm";
import { enquiryDirectory, logActivity, readEnquiry, statuses, updateEnquiry } from "@/lib/enquiries";
import { allow, blocked, clearLimit, clientKey, minutes } from "@/lib/rate-limit";
import { can, canSeeLead } from "@/lib/roles";
import { hashPassword, listUsers, updateUser, verifyPassword } from "@/lib/users";
import { authenticate, currentUser, endSession, ownerId, requireUser, startSession } from "./session";

export async function signIn(data: FormData) {
  const login = String(data.get("login") ?? "").trim().toLowerCase().slice(0, 254);
  const password = data.get("password");
  const attempts = "login:" + clientKey(await headers());
  const account = "login-account:" + login;
  if (blocked(attempts, 5, minutes(15)) || blocked(account, 30, minutes(15))) redirect("/admin/login?error=locked");
  const user = typeof password === "string" && password.length <= 512 ? await authenticate(login, password) : null;
  if (!user) {
    allow(attempts, 5, minutes(15));
    allow(account, 30, minutes(15));
    redirect("/admin/login?error=1");
  }
  clearLimit(attempts);
  await startSession(user);
  redirect("/admin");
}

export async function signOut() {
  await endSession();
  redirect("/admin/login");
}

/** Also used for the first sign-in, when the rest of the dashboard is still closed. */
export async function changePassword(data: FormData) {
  const user = await currentUser();
  if (!user) redirect("/admin/login");
  if (user.id === ownerId) notFound();
  const current = String(data.get("current") ?? "").slice(0, 512);
  const next = String(data.get("next") ?? "");
  const attempts = "password:" + user.id;
  if (blocked(attempts, 5, minutes(15))) redirect("/admin/account?error=locked");
  const stored = (await listUsers()).find(({ id }) => id === user.id);
  if (!stored || !(await verifyPassword(current, stored.password))) {
    allow(attempts, 5, minutes(15));
    redirect("/admin/account?error=current");
  }
  if (next.length < 10 || next.length > 200 || next === current) redirect("/admin/account?error=new");
  if (next !== data.get("repeat")) redirect("/admin/account?error=repeat");
  const password = await hashPassword(next);
  const session = stored.session + 1;
  await updateUser(user.id, (item) => ({ ...item, password, session, temporary: false }));
  await startSession({ id: user.id, session });
  redirect("/admin/account?saved=1");
}

export async function saveLead(id: string, data: FormData) {
  const user = await requireUser("leads.edit");
  const directory = enquiryDirectory();
  const lead = directory ? await readEnquiry(directory, id) : null;
  if (!directory || !lead || !canSeeLead(user, lead)) notFound();
  const status = statuses.find((stage) => stage === data.get("status"));
  const followUpDate = data.get("followUpDate");
  const href = "/admin/enquiries/" + encodeURIComponent(id);
  if (!status || typeof followUpDate !== "string" || (followUpDate !== "" && !validFollowUp(followUpDate))) redirect(href + "?error=fields");

  let owner = { assignee: lead.assignee, assigneeId: lead.assigneeId };
  const choice = data.get("assigneeId");
  if (can(user, "leads.assign") && typeof choice === "string" && choice !== "keep") {
    const person = (await listUsers()).find((item) => item.id === choice && item.active);
    if (choice && !person) redirect(href + "?error=fields");
    owner = { assignee: person?.name ?? "", assigneeId: person?.id };
  }
  await updateEnquiry(directory, id, (current) => logActivity({ ...current, ...owner, status, followUpDate }, user.name, [
    current.status !== status && `Stage changed from ${current.status} to ${status}`,
    (current.assignee ?? "") !== (owner.assignee ?? "") && (owner.assignee ? "Assigned to " + owner.assignee : "Assignment removed"),
    (current.followUpDate ?? "") !== followUpDate && (followUpDate ? "Follow-up set for " + followUpDate : "Follow-up date removed"),
  ]));
  redirect(href + "?saved=lead");
}

export async function addLeadNote(id: string, data: FormData) {
  const user = await requireUser("leads.edit");
  const directory = enquiryDirectory();
  const lead = directory ? await readEnquiry(directory, id) : null;
  if (!directory || !lead || !canSeeLead(user, lead)) notFound();
  const value = data.get("note");
  const text = typeof value === "string" ? value.trim() : "";
  const href = "/admin/enquiries/" + encodeURIComponent(id);
  if (!text || text.length > 2000) redirect(href + "?error=note");
  const note = { id: randomUUID(), createdAt: new Date().toISOString(), by: user.name, text };
  await updateEnquiry(directory, id, (current) => ({ ...current, notes: [...(current.notes ?? []), note] }));
  redirect(href + "?saved=note");
}
