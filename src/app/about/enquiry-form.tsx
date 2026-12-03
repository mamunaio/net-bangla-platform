"use client";

import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

const fieldClass =
  "w-full rounded-xl border border-[var(--line)] bg-[#070d26] px-4 py-3 text-[var(--ink)]";

const salesOptionClass =
  "flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-[#a9b9f133] bg-[#070d26]/60 px-3 py-2 text-sm text-[#dce4ff] transition-colors hover:border-[#a9b9f180] hover:bg-[#151f48] has-checked:border-[#9cb2ff] has-checked:bg-[#273b79] has-checked:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#b5c6ff] has-disabled:cursor-not-allowed has-disabled:opacity-65 motion-reduce:transition-none";

const deliveryError = "Online delivery is unavailable. Please email us directly or try again.";

const salesDepartments = ["Sales", "Customer Support", "Product Development", "Other"];
const salesServices = ["BPO (Business Process Outsourcing)", "Finance & Accounting (F&A) BPO", "Data Processing", "Data Analysis Services", "Digital Marketing"];

export function EnquiryForm({ email, projectServices, serviceInterest }: { email: string; projectServices?: readonly string[]; serviceInterest?: "sales" | "contact" }) {
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function sendEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const fields = Object.fromEntries(formData);
    setSent(false);
    setError("");

    const name = String(fields.name).trim();
    const message = String(fields.message).trim();
    const subject = String(fields.subject ?? "").trim();

    if (projectServices) {
      const phone = String(fields.phone).trim();
      if (!name || !phone || !message) {
        setError("Enter your name, phone number, and project scope before requesting a quotation.");
        return;
      }

      fields.subject = `AI Automation enquiry: ${fields.service}`;
      fields.message = [
        `Service: ${fields.service}`,
        `Phone: ${phone}`,
        fields.organization ? `Organization: ${fields.organization}` : "",
        fields.timeline ? `Timeline: ${fields.timeline}` : "",
        message,
      ].filter(Boolean).join("\n");
    } else if (serviceInterest) {
      const departments = formData.getAll("department").join(", ");
      const city = String(fields.city ?? "").trim();
      fields.subject = subject || (serviceInterest === "contact" ? "Contact enquiry" : "Sales enquiry");
      fields.message = [
        `Service interest: ${fields.service}`,
        departments ? `Departments: ${departments}` : "",
        city ? `City: ${city}` : "",
        message,
      ].filter(Boolean).join("\n");
    } else if (!name || !subject || !message) {
      setError("Enter your name, subject, and message before sending an enquiry.");
      return;
    }
    setPending(true);

    try {
      const response = await fetch("/api/about-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: projectServices ? "quotation" : serviceInterest ?? "website", name: serviceInterest && !name ? (serviceInterest === "contact" ? "Website visitor" : "Sales enquiry") : name, email: fields.email, subject: projectServices || serviceInterest ? fields.subject : subject, message: projectServices || serviceInterest ? fields.message : message }),
      });

      if (response.status === 204) {
        form.reset();
        setSent(true);
      } else if (response.status === 400) {
        setError(serviceInterest ? "Check your email address and service selection, then try again." : "Please check your details and fill in every field.");
      } else {
        setError(deliveryError);
      }
    } catch {
      setError(deliveryError);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={sendEnquiry}>
      <fieldset disabled={pending} className="grid min-w-0 gap-4">
        <legend className="sr-only">Project enquiry</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5">
            Name
            <input className={fieldClass} name="name" autoComplete="name" maxLength={120} required={!serviceInterest} />
          </label>
          <label className="grid gap-1.5">
            {serviceInterest ? "Email (required)" : "Work email"}
            <input className={fieldClass} name="email" type="email" autoComplete="email" maxLength={254} required />
          </label>
        </div>
        {serviceInterest && (
          <>
            <fieldset className="min-w-0">
              <legend className="mb-2">Which departments does your enquiry relate to?</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {salesDepartments.map((department) => (
                  <label key={department} className={salesOptionClass}>
                    <input type="checkbox" name="department" value={department} className="peer sr-only" />
                    <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-md border border-[#a9b9f180] bg-[#070d26] text-transparent peer-checked:border-[#c6d4ff] peer-checked:bg-[#c6d4ff] peer-checked:text-[#101a3f]">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    {department}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="grid gap-1.5">
              City
              <input className={fieldClass} name="city" autoComplete="address-level2" maxLength={120} />
            </label>
          </>
        )}
        {projectServices ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid min-w-0 gap-1.5">
                Phone or WhatsApp
                <input className={fieldClass} name="phone" type="tel" autoComplete="tel" maxLength={40} required />
              </label>
              <label className="grid min-w-0 gap-1.5">
                Organization (optional)
                <input className={fieldClass} name="organization" autoComplete="organization" maxLength={120} />
              </label>
            </div>
            <label className="grid min-w-0 gap-1.5">
              Required service
              <select className={fieldClass} name="service" defaultValue="" required>
                <option value="" disabled>Select a service</option>
                {projectServices.map((service) => <option key={service}>{service}</option>)}
                <option>Multiple services</option>
              </select>
            </label>
            <label className="grid min-w-0 gap-1.5">
              Deployment timeline (optional)
              <select className={fieldClass} name="timeline" defaultValue="">
                <option value="">Select a timeline</option>
                <option>Within 2 to 4 weeks</option>
                <option>Within 1 to 3 months</option>
                <option>More than 3 months</option>
                <option>Still planning</option>
              </select>
            </label>
          </>
        ) : (
          <label className="grid gap-1.5">
            Subject
            <input className={fieldClass} name="subject" maxLength={160} required={!serviceInterest} />
          </label>
        )}
        {serviceInterest && (
          <fieldset className="min-w-0">
            <legend className="mb-2">Which service are you interested in? (required)</legend>
            <div className="grid gap-2">
              {salesServices.map((service) => (
                <label key={service} className={salesOptionClass}>
                  <input type="radio" name="service" value={service} className="peer sr-only" required />
                  <span aria-hidden="true" className="size-5 shrink-0 rounded-full border border-[#a9b9f180] bg-[#070d26] peer-checked:border-[#c6d4ff] peer-checked:bg-[#c6d4ff] peer-checked:shadow-[inset_0_0_0_4px_#111b40]" />
                  {service}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <label className="grid gap-1.5">
          {projectServices ? "Project scope" : serviceInterest ? "Comments or questions" : "Message"}
          <textarea className={fieldClass} name="message" rows={4} maxLength={projectServices || serviceInterest ? 4600 : 5000} required={!serviceInterest} />
        </label>
        <Button type="submit" variant="white" className="justify-self-start disabled:opacity-65">
          {pending ? "Sending…" : projectServices ? "Request a quotation" : "Send enquiry"}
        </Button>
      </fieldset>
      {sent && <p role="status" className="mt-4">Your enquiry was sent.</p>}
      {error && (
        <p role="alert" className="mt-4">
          {error}
          {error === deliveryError && <> <a href={`mailto:${email}`} className="underline">{email}</a></>}
        </p>
      )}
    </form>
  );
}
