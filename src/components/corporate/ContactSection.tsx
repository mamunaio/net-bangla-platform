"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { siteConfig } from "@/content/site";
import { WhatsAppIcon } from "./BrandIcons";
import { homeContent } from "@/content/home";

const interests = [...homeContent.serviceAreas.map(({ title }) => title), "Other"];

type Status = { tone: "ok" | "error"; text: string } | null;

type ContactCopy = { eyebrow: string; title: string; lead: string };

/** Enquiry section with contact details and a form that reaches the lead CRM. */
export function ContactSection({
  id = "contact",
  copy = homeContent.contact,
  source = "contact",
}: {
  id?: string;
  copy?: ContactCopy;
  source?: "contact" | "website";
} = {}) {
  const contact = copy;
  const titleId = id + "-title";
  const office = siteConfig.footer.locations[0];
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("website") ?? "")) return; // bots fill the hidden field

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const organization = String(data.get("organization") ?? "").trim();
    const interest = String(data.get("interest") ?? "");
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setStatus({ tone: "error", text: "Please enter your name, email and message." });
      return;
    }

    setPending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/about-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source,
          name,
          email,
          subject: "Website enquiry: " + interest,
          message: [organization && "Organization: " + organization, "Interest: " + interest, "", message].filter((line) => line !== "").join("\n"),
        }),
      });
      if (response.status === 204) {
        form.reset();
        setStatus({ tone: "ok", text: "Thank you. Your enquiry has been sent and our team will contact you." });
      } else if (response.status === 400) {
        setStatus({ tone: "error", text: "Please check your details and try again." });
      } else {
        setStatus({ tone: "error", text: "Online delivery is unavailable right now. Please email " + siteConfig.email + "." });
      }
    } catch {
      setStatus({ tone: "error", text: "Online delivery is unavailable right now. Please email " + siteConfig.email + "." });
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="cx-section" aria-labelledby={titleId} id={id}>
      <div className="cx-wrap cx-contact">
        <div>
          <span className="cx-eyebrow">{contact.eyebrow}</span>
          <h2 id={titleId} className="cx-title">{contact.title}</h2>
          <p className="cx-lead">{contact.lead}</p>
          <ul className="cx-contact-list">
            <li><WhatsAppIcon /><div><strong>Phone / WhatsApp</strong><a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${siteConfig.phone}`}>{siteConfig.phone}</a></div></li>
            <li><Mail aria-hidden="true" /><div><strong>Email</strong><a href={"mailto:" + siteConfig.email}>{siteConfig.email}</a></div></li>
            <li><MapPin aria-hidden="true" /><div><strong>Head office</strong><span>{office.address}</span></div></li>
          </ul>
        </div>

        <form className="cx-form" onSubmit={submit}>
          <div hidden>
            <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="cx-form-row">
            <label>Full name<input name="name" autoComplete="name" maxLength={120} required /></label>
            <label>Work email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
          </div>
          <div className="cx-form-row">
            <label>Organization<input name="organization" autoComplete="organization" maxLength={120} /></label>
            <label>Area of interest
              <select name="interest" defaultValue={interests[0]}>
                {interests.map((interest) => <option key={interest}>{interest}</option>)}
              </select>
            </label>
          </div>
          <label>How can we help?<textarea name="message" rows={5} maxLength={4500} required /></label>
          {status && <p className="cx-form-status" data-tone={status.tone} role={status.tone === "error" ? "alert" : "status"}>{status.text}</p>}
          <button type="submit" className="cx-btn cx-btn-primary" disabled={pending}>
            {pending ? "Sending…" : "Send enquiry"}<Send aria-hidden="true" />
          </button>
          <p className="cx-form-note">We use your details only to respond to this enquiry.</p>
        </form>
      </div>
    </section>
  );
}
