"use server";

import { randomUUID } from "node:crypto";
import { notFound } from "next/navigation";
import { validFollowUp } from "@/lib/crm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { enquiryDirectory, statuses, updateEnquiry } from "@/lib/enquiries";
import { cookieName, passwordMatches, requireAdmin, sessionDuration, sessionToken } from "./session";

export async function signIn(data: FormData) {
  const password = data.get("password");
  if (typeof password !== "string" || password.length > 512 || !passwordMatches(password)) {
    redirect("/admin/login?error=1");
  }
  const expires = Math.floor(Date.now() / 1000) + sessionDuration;
  (await cookies()).set(cookieName, sessionToken(expires), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax",
    maxAge: sessionDuration, path: "/admin",
  });
  redirect("/admin");
}

export async function signOut() {
  (await cookies()).set(cookieName, "", { path: "/admin", maxAge: 0 });
  redirect("/admin/login");
}

export async function saveLead(id: string, data: FormData) {
  await requireAdmin();
  const directory = enquiryDirectory();
  if (!directory) notFound();
  const status = statuses.find((stage) => stage === data.get("status"));
  const assignee = data.get("assignee");
  const followUpDate = data.get("followUpDate");
  const href = "/admin/enquiries/" + encodeURIComponent(id);
  if (!status || typeof assignee !== "string" || assignee.trim().length > 120 ||
      typeof followUpDate !== "string" || (followUpDate !== "" && !validFollowUp(followUpDate))) {
    redirect(href + "?error=fields");
  }
  if (!(await updateEnquiry(directory, id, (lead) => ({ ...lead, status, assignee: assignee.trim(), followUpDate })))) notFound();
  redirect(href + "?saved=lead");
}

export async function addLeadNote(id: string, data: FormData) {
  await requireAdmin();
  const directory = enquiryDirectory();
  if (!directory) notFound();
  const value = data.get("note");
  const text = typeof value === "string" ? value.trim() : "";
  const href = "/admin/enquiries/" + encodeURIComponent(id);
  if (!text || text.length > 2000) redirect(href + "?error=note");
  const note = { id: randomUUID(), createdAt: new Date().toISOString(), text };
  if (!(await updateEnquiry(directory, id, (lead) => ({ ...lead, notes: [...(lead.notes ?? []), note] })))) notFound();
  redirect(href + "?saved=note");
}
