import { randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import { siteConfig } from "@/content/site";

export function mailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD);
}

type Mail = { to: string | readonly string[]; subject: string; text: string; automatic?: boolean; messageId?: string };

export async function sendMail({ to, subject, text, automatic, messageId }: Mail) {
  const port = Number(process.env.SMTP_PORT) || 465;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    // Port 587 must upgrade to TLS, except for a mail server on this machine.
    requireTLS: port !== 465 && process.env.SMTP_HOST !== "127.0.0.1",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  await transport.sendMail({
    from: { name: siteConfig.name, address: process.env.MAIL_FROM || process.env.SMTP_USER! },
    replyTo: siteConfig.email,
    // Address objects, so a crafted value cannot add more recipients.
    to: (typeof to === "string" ? [to] : to).map((address) => ({ name: "", address })),
    subject: subject.replace(/[\r\n]+/g, " "),
    text,
    messageId,
    headers: automatic ? { "Auto-Submitted": "auto-replied", "X-Auto-Response-Suppress": "All" } : undefined,
  });
}

/** A 5xx answer means the mail server refused the message for good; anything else may pass. */
function refusedForGood(error: unknown) {
  const code = (error as { responseCode?: unknown } | null)?.responseCode;
  return typeof code === "number" && code >= 500;
}

const retryDelays = [5_000, 30_000, 120_000];

/**
 * Tries again when the mail server is busy or unreachable, and throws the last error.
 * Every attempt has the same Message-ID, so a mailbox can recognise a copy if an
 * earlier attempt did get through. Only for work that no visitor is waiting for.
 */
export async function sendMailWithRetry(mail: Mail, onRetry?: (error: unknown) => Promise<void>) {
  const messageId = `<${randomUUID()}@${siteConfig.domain}>`;
  for (let attempt = 0; ; attempt++) {
    try {
      return await sendMail({ ...mail, messageId });
    } catch (error) {
      if (attempt === retryDelays.length || refusedForGood(error)) throw error;
      await onRetry?.(error);
      await new Promise((resolve) => setTimeout(resolve, retryDelays[attempt]));
    }
  }
}
