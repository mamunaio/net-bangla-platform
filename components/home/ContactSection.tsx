"use client";

import React, { useState, forwardRef, useImperativeHandle } from "react";

export interface ContactSectionRef {
  setService: (service: string) => void;
  setMessage: (message: string) => void;
  focusName: () => void;
  scrollIntoView: () => void;
}

interface ContactSectionProps {
  onDraftReady: (draft: {
    subject: string;
    body: string;
    mailto: string;
  }) => void;
}

export const ContactSection = forwardRef<ContactSectionRef, ContactSectionProps>(
  ({ onDraftReady }, ref) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [service, setService] = useState("General enquiry");
    const [message, setMessage] = useState("");
    const [formStatus, setFormStatus] = useState("");

    const nameInputRef = React.useRef<HTMLInputElement>(null);
    const sectionRef = React.useRef<HTMLElement>(null);

    useImperativeHandle(ref, () => ({
      setService: (newService: string) => {
        if (newService) setService(newService);
      },
      setMessage: (newMessage: string) => {
        if (newMessage && !message.trim()) {
          setMessage(newMessage);
        }
      },
      focusName: () => {
        nameInputRef.current?.focus({ preventScroll: true });
      },
      scrollIntoView: () => {
        sectionRef.current?.scrollIntoView({
          behavior:
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
        });
      },
    }));

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const trimmedName = name.trim();
      const trimmedEmail = email.trim();
      const trimmedMessage = message.trim();

      if (!trimmedName || !trimmedMessage) {
        setFormStatus("Please add your name and a short message.");
        return;
      }

      const subject = `Website enquiry: ${service}`;
      const body = `Hello Net Bangla team,\n\n${trimmedMessage}\n\nService: ${service}\nName: ${trimmedName}\nWork email: ${trimmedEmail}\n\nThank you.`;
      const mailto = `mailto:info@netbanglaltd.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      setFormStatus("Draft prepared. Open your email app to send your enquiry.");

      onDraftReady({
        subject,
        body,
        mailto,
      });
    };

    return (
      <section
        ref={sectionRef}
        className="section container"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="contact-panel">
          <div className="contact-copy">
            <p className="eyebrow">Let&apos;s start a conversation</p>
            <h2 id="contact-title">
              Your next chapter.<br />Let&apos;s build it.
            </h2>
            <p>
              Tell us about your business<br />and what you need.
            </p>
            <a href="mailto:info@netbanglaltd.com">info@netbanglaltd.com</a>
          </div>

          <form className="contact-form" id="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="contact-name">
                Name
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  maxLength={100}
                />
              </label>
              <label htmlFor="contact-email">
                Work email
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                  maxLength={180}
                />
              </label>
            </div>

            <label htmlFor="contact-service">
              I&apos;m interested in
              <select
                id="contact-service"
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option value="General enquiry">Select a service</option>
                <option value="Contact Center & CX">Contact Center &amp; CX</option>
                <option value="Finance & Accounting">Finance &amp; Accounting</option>
                <option value="AI & Data Intelligence">AI &amp; Data Intelligence</option>
                <option value="Software & Cloud">Software &amp; Cloud</option>
                <option value="Facility visit">Facility visit</option>
              </select>
            </label>

            <label htmlFor="contact-message">
              What can we help with?
              <textarea
                id="contact-message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="A little about your goals, team or project…"
                rows={3}
                required
                maxLength={3000}
              />
            </label>

            <button className="button button-dark cursor-pointer" type="submit">
              Prepare my enquiry{" "}
              <svg className="icon" aria-hidden="true">
                <use href="#i-mail" />
              </svg>
            </button>
            <p className="form-note">Opens a ready-to-send draft in your email app.</p>
            {formStatus && (
              <p id="form-status" className="form-status" role="status">
                {formStatus}
              </p>
            )}
          </form>
        </div>
      </section>
    );
  }
);

ContactSection.displayName = "ContactSection";
