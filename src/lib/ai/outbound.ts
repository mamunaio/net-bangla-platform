import { siteConfig } from "@/content/site";

const digits = (value: string) => value.replace(/\D/g, "");
const ownPhone = digits(siteConfig.phone).slice(-10);

/**
 * Anyone can type someone else's address into the form, so an automatic email
 * must never carry links, addresses or phone numbers other than our own.
 */
export function safeToSend(text: string) {
  if (!text.trim() || text.length > 4000) return false;
  const domains = text.match(/(?:[\p{L}\d-]+\.)+\p{L}{2,}/gu) ?? [];
  if (domains.some((domain) => !/^(www\.)?netbanglaltd\.com$/i.test(domain))) return false;
  if ((text.match(/[^\s@]+@[^\s@]+/g) ?? []).some((address) => !address.toLowerCase().includes(siteConfig.email))) return false;
  return (text.match(/\+?\d[\d\s().-]{7,}\d/g) ?? []).every((number) => digits(number).endsWith(ownPhone));
}

/** The name of a chat lead who did not give one. */
export const unnamedVisitor = "Website visitor";

export function fallbackReply(name: string) {
  const greeting = name !== unnamedVisitor && /^[\p{L}\p{M}' -]{1,60}$/u.test(name) ? `Dear ${name},` : "Hello,";
  return `${greeting}

Thank you for contacting Net Bangla Limited. We have received your enquiry and our team will review it and get back to you.

If you would like to add any details, reply to this email or call ${siteConfig.phone}.`;
}

export function signed(text: string, automatic: boolean) {
  return `${text.trim()}

Kind regards,
Net Bangla Limited
${siteConfig.phone} | ${siteConfig.email}
https://${siteConfig.domain}${automatic ? "\n\nThis reply was prepared automatically by our AI assistant. Reply to this email to reach our team." : ""}`;
}

export const replySubject = "Your enquiry to Net Bangla Limited";
