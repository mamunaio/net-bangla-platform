"use client";

import React, { useState } from "react";
import { siteConfig } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

export function ContactCta() {
  const { contact } = siteConfig;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: contact.serviceOptions[0],
    message: "",
    honeypot: "", // Bot prevention honeypot
  });
  const [isDraftReady, setIsDraftReady] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Bot check
    if (formData.honeypot || !formData.name.trim()) return;
    setIsDraftReady(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      service: contact.serviceOptions[0],
      message: "",
      honeypot: "",
    });
    setIsDraftReady(false);
  };

  return (
    <section id="contact">
      <div className="w">
        <Reveal>
          <div className="cn">
            {/* Left Column: Heading & Email */}
            <div>
              <h2 className="display">{contact.heading}</h2>
              <p>{contact.description}</p>
              <a className="ml" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </div>

            {/* Right Column: Accessible Form or Confirmation */}
            {isDraftReady ? (
              <div className="cn-success" role="status" aria-live="polite">
                <div className="cn-success-icon" aria-hidden="true">
                  ✓
                </div>
                <h3 className="display">Your email draft is ready</h3>
                <p>
                  Open your email app to review and send your enquiry about <b>{formData.service}</b>.
                </p>
                <div className="cn-success-actions">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cn-reset-btn"
                  >
                    Start a new draft
                  </button>
                  <a
                    href={`mailto:${contact.email}?subject=${encodeURIComponent(
                      `Enquiry: ${formData.service}`
                    )}&body=${encodeURIComponent(
                      `${formData.message}\n\n${formData.name} (${formData.email})`
                    )}`}
                    className="cn-mail-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in email app ↗
                  </a>
                </div>
              </div>
            ) : (
              <form id="f" onSubmit={handleSubmit}>
                {/* Honeypot field - visually hidden */}
                <div
                  className="sr-only"
                  aria-hidden="true"
                  style={{ display: "none" }}
                >
                  <label htmlFor="company_title">Do not fill this</label>
                  <input
                    id="company_title"
                    type="text"
                    name="company_title"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.honeypot}
                    onChange={(e) =>
                      setFormData({ ...formData, honeypot: e.target.value })
                    }
                  />
                </div>

                <div className="f2">
                  <label htmlFor="fn">
                    Name
                    <input
                      id="fn"
                      type="text"
                      placeholder="Your name"
                      autoComplete="name"
                      pattern=".*\S.*"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </label>
                  <label htmlFor="fe">
                    Work email
                    <input
                      id="fe"
                      type="email"
                      placeholder="you@company.com"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </label>
                </div>

                <label htmlFor="fs">
                  I’m interested in
                  <select
                    id="fs"
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                  >
                    {contact.serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label htmlFor="fm">
                  What can we help with?
                  <textarea
                    id="fm"
                    rows={3}
                    placeholder="A little about your goals, team or project…"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </label>

                <button type="submit">{contact.submitButton}</button>
                <small>{contact.note}</small>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
