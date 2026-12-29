import nodemailer from "nodemailer";
import { siteConfig } from "@/content/site";

export function mailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD);
}

type Mail = { to: string | readonly string[]; subject: string; text: string; automatic?: boolean };

export async function sendMail({ to, subject, text, automatic }: Mail) {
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
    headers: automatic ? { "Auto-Submitted": "auto-replied", "X-Auto-Response-Suppress": "All" } : undefined,
  });
}
