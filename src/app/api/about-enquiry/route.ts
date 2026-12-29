import { after } from "next/server";
import { siteConfig } from "@/content/site";
import { handleNewLead, notifyStaff } from "@/lib/ai/autopilot";
import { logAiError } from "@/lib/ai/client";
import { allow, clientKey, minutes } from "@/lib/rate-limit";
import { enquiryDirectory, recordEnquiry, sources } from "@/lib/enquiries";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return new Response(null, { status: 415 });
  }

  const data: unknown = await request.json().catch(() => null);
  if (!data || typeof data !== "object") {
    return new Response(null, { status: 400 });
  }

  const fields = data as Record<string, unknown>;
  const name = typeof fields.name === "string" ? fields.name.trim() : "";
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  const subject = typeof fields.subject === "string" ? fields.subject.trim() : "";
  const message = typeof fields.message === "string" ? fields.message.trim() : "";
  if (
    !name || name.length > 120 || !emailPattern.test(email) || email.length > 254 ||
    !subject || subject.length > 160 || !message || message.length > 5000
  ) {
    return new Response(null, { status: 400 });
  }

  if (!allow("enquiry:" + clientKey(request.headers), 8, minutes(10))) {
    return new Response(null, { status: 429 });
  }

  const source = typeof fields.source === "string" && Object.hasOwn(sources, fields.source)
    ? fields.source as keyof typeof sources : "website";
  const directory = enquiryDirectory();
  if (directory) {
    try {
      const id = await recordEnquiry(directory, { source, name, email, subject, message });
      after(() => handleNewLead(directory, id));
    } catch {
      return new Response(null, { status: 503 });
    }
  } else {
    // Without lead storage the alert email is the only record, so it is sent before answering.
    try {
      if (await notifyStaff({ source, name, email, subject, message })) return new Response(null, { status: 204 });
    } catch (error) {
      logAiError("enquiry-alert", error);
    }
  }

  const webhook = process.env.ABOUT_ENQUIRY_WEBHOOK_URL;
  const token = process.env.ABOUT_ENQUIRY_WEBHOOK_TOKEN;
  if (!webhook || !token) {
    return new Response(null, { status: directory ? 204 : 503 });
  }

  try {
    const delivery = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ to: siteConfig.email, name, email, subject, message }),
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    return new Response(null, { status: directory || delivery.ok ? 204 : 502 });
  } catch {
    return new Response(null, { status: directory ? 204 : 502 });
  }
}
