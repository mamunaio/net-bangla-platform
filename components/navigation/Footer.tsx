"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HomeDialog, DialogType } from "@/components/home/HomeDialog";
import { SERVICES_MAP } from "@/components/home/ExpertiseSection";

export const Footer: React.FC = () => {
  const [dialogState, setDialogState] = useState<DialogType>(null);

  const handleDownloadProfile = () => {
    const link = document.createElement("a");
    link.href = "/home/Net-Bangla-Business-Profile-2025.pdf";
    link.download = "Net-Bangla-Business-Profile-2025.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleOpenService = (serviceKey: string) => {
    const service = SERVICES_MAP[serviceKey];
    if (service) {
      setDialogState({ type: "service", service });
    }
  };

  const handleOpenPolicy = (policyKey: "privacy" | "terms") => {
    setDialogState({ type: "policy", policyKey });
  };

  const handleDiscussService = (serviceName: string) => {
    const serviceInput = document.getElementById("contact-service") as HTMLSelectElement | null;
    const messageInput = document.getElementById("contact-message") as HTMLTextAreaElement | null;
    const nameInput = document.getElementById("contact-name") as HTMLInputElement | null;
    const contactSection = document.getElementById("contact");

    if (serviceInput) serviceInput.value = serviceName;
    if (messageInput && !messageInput.value.trim()) {
      messageInput.value = `I would like to discuss ${serviceName} for our business.`;
    }

    if (contactSection) {
      contactSection.scrollIntoView({
        behavior:
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
      });
    }
    if (nameInput) {
      nameInput.focus({ preventScroll: true });
    }
  };

  return (
    <>
      <footer className="site-footer container">
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-brand">
            <Link className="brand" href="/" aria-label="Net Bangla, back to top">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/home/logo.svg"
                alt="Net Bangla"
                width={169}
                height={59}
              />
            </Link>
            <p>
              People, operations and technology.<br />Connected around your business.
            </p>
            <div className="social-links">
              <a
                href="https://www.linkedin.com/company/net-bangla-limited"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://www.facebook.com/netbanglaltd"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Expertise Col */}
          <div>
            <h3>Expertise</h3>
            <button
              type="button"
              className="cursor-pointer"
              onClick={() => handleOpenService("cx")}
            >
              Contact Center
            </button>
            <button
              type="button"
              className="cursor-pointer"
              onClick={() => handleOpenService("finance")}
            >
              Finance &amp; Back Office
            </button>
            <button
              type="button"
              className="cursor-pointer"
              onClick={() => handleOpenService("ai")}
            >
              AI &amp; Data
            </button>
            <button
              type="button"
              className="cursor-pointer"
              onClick={() => handleOpenService("software")}
            >
              Software &amp; Cloud
            </button>
          </div>

          {/* Company Col */}
          <div>
            <h3>Company</h3>
            <a href="/about">About</a>
            <button
              type="button"
              className="cursor-pointer"
              onClick={handleDownloadProfile}
            >
              Business Profile
            </button>
            <a href="/#industries">Industries</a>
            <a href="/#contact">Contact</a>
          </div>

          {/* Connect Col */}
          <div>
            <h3>Connect</h3>
            <p>Dhaka · Denmark · Canada</p>
            <a href="mailto:info@netbanglaltd.com">info@netbanglaltd.com</a>
            <a href="tel:+8801970711632">+88 01970 711632</a>
            <a
              href="https://wa.me/8801970711632"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Legal Row */}
        <div className="legal">
          <span>&copy; 2026 Net Bangla Limited</span>
          <div>
            <button
              type="button"
              className="cursor-pointer"
              onClick={() => handleOpenPolicy("privacy")}
            >
              Privacy
            </button>
            <button
              type="button"
              className="cursor-pointer"
              onClick={() => handleOpenPolicy("terms")}
            >
              Terms
            </button>
            <a href="/#governance">Data security</a>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "auto"
                    : "smooth",
                });
              }}
            >
              Back to top &uarr;
            </a>
          </div>
        </div>

        {/* Monumental Signature Brand Display */}
        <div className="brand-signature select-none" aria-label="Net Bangla">
          Net Bangla<span>.</span>
        </div>
        <p className="signature-tagline">People. Operations. Technology.</p>
      </footer>

      {/* Footer Dialog */}
      <HomeDialog
        dialogState={dialogState}
        onClose={() => setDialogState(null)}
        onDiscussService={handleDiscussService}
      />
    </>
  );
};
