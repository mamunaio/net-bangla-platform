"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ServiceDetail } from "./ExpertiseSection";

export type DialogType =
  | { type: "service"; service: ServiceDetail }
  | { type: "certificate"; certKey: "basis" | "bacco" }
  | { type: "draft"; subject: string; body: string; mailto: string }
  | { type: "policy"; policyKey: "privacy" | "terms" }
  | null;

interface HomeDialogProps {
  dialogState: DialogType;
  onClose: () => void;
  onDiscussService: (serviceName: string) => void;
}

const POLICIES = {
  privacy: {
    title: "Your privacy",
    eyebrow: "Net Bangla Limited",
    text: [
      "This page does not send your form entries to a website server or store them in your browser. The enquiry form prepares a draft for your own email app. You decide whether to send it.",
      "YouTube, social media and messaging links open third-party services with their own privacy policies. No video or third-party tracking is loaded automatically by this page.",
      "For Net Bangla Limited’s company privacy and data handling policies, contact info@netbanglaltd.com.",
    ],
  },
  terms: {
    title: "Service enquiries",
    eyebrow: "Net Bangla Limited",
    text: [
      "This page introduces Net Bangla Limited and its services. Submitting an email enquiry does not create a service agreement.",
      "Scope, pricing, confidentiality, delivery commitments and contractual terms are agreed directly with Net Bangla Limited before work begins.",
      "Contact info@netbanglaltd.com for the applicable company terms and supporting documents.",
    ],
  },
};

export const HomeDialog: React.FC<HomeDialogProps> = ({
  dialogState,
  onClose,
  onDiscussService,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copyStatus, setCopyStatus] = useState("");

  useEffect(() => {
    const dialogEl = dialogRef.current;
    if (!dialogEl) return;

    if (dialogState) {
      if (!dialogEl.open) {
        dialogEl.showModal();
        document.body.classList.add("modal-open");
        dialogEl.scrollTop = 0;
      }
    } else {
      if (dialogEl.open) {
        dialogEl.close();
      }
      document.body.classList.remove("modal-open");
      setCopyStatus("");
    }
  }, [dialogState]);

  // Handle outside click dismissal
  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialogEl = dialogRef.current;
    if (!dialogEl || e.target !== dialogEl) return;
    const r = dialogEl.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    ) {
      onClose();
    }
  };

  const handleCopyDraft = async (body: string, subject: string) => {
    const text = `To: info@netbanglaltd.com\nSubject: ${subject}\n\n${body}`;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      setCopyStatus("Enquiry copied. Paste it into your email app.");
    } catch {
      setCopyStatus("Select and copy the draft above, then email it to info@netbanglaltd.com.");
    }
  };

  if (!dialogState) return <dialog ref={dialogRef} className="detail-dialog" hidden />;

  let title = "";
  let eyebrow = "Net Bangla Limited";

  if (dialogState.type === "service") {
    title = dialogState.service.name;
    eyebrow = dialogState.service.eyebrow;
  } else if (dialogState.type === "certificate") {
    title = `${dialogState.certKey.toUpperCase()} membership document`;
    eyebrow = "Company-supplied document · 2025";
  } else if (dialogState.type === "draft") {
    title = "Your enquiry is ready.";
    eyebrow = "One more step";
  } else if (dialogState.type === "policy") {
    title = POLICIES[dialogState.policyKey].title;
    eyebrow = POLICIES[dialogState.policyKey].eyebrow;
  }

  return (
    <dialog
      ref={dialogRef}
      className="detail-dialog"
      onClick={handleDialogClick}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="dialog-heading">
        <p className="eyebrow" id="dialog-eyebrow">
          {eyebrow}
        </p>
        <button
          className="icon-button cursor-pointer"
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <svg className="icon" aria-hidden="true">
            <use href="#i-close" />
          </svg>
        </button>
      </div>

      <h2 id="dialog-title">{title}</h2>

      <div id="dialog-content">
        {/* 1. Service Detail View */}
        {dialogState.type === "service" && (
          <>
            <p>{dialogState.service.description}</p>
            <ul>
              {dialogState.service.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <div className="dialog-actions">
              <button
                type="button"
                className="button button-dark cursor-pointer"
                onClick={() => {
                  onClose();
                  onDiscussService(dialogState.service.name);
                }}
              >
                Discuss this service
              </button>
            </div>
          </>
        )}

        {/* 2. Certificate Document View */}
        {dialogState.type === "certificate" && (
          <div>
            {dialogState.certKey === "basis" ? (
              <Image
                className="certificate-image w-full h-auto rounded-xl border border-[#e3e6ec]"
                src="/home/basis-certificate.jpg"
                alt="Supplied BASIS membership certificate, 2025"
                width={800}
                height={1100}
                priority
              />
            ) : (
              <Image
                className="certificate-image w-full h-auto rounded-xl border border-[#e3e6ec]"
                src="/home/bacco-certificate.jpg"
                alt="Supplied BACCO membership certificate, 2025"
                width={800}
                height={1100}
                priority
              />
            )}
          </div>
        )}

        {/* 3. Email Draft Preview View */}
        {dialogState.type === "draft" && (
          <>
            <p>
              Open the draft in your email app and press Send when you are ready. Nothing has been sent yet.
            </p>
            <pre className="draft-preview">{dialogState.body}</pre>
            <div className="dialog-actions">
              <a
                className="button button-dark"
                href={dialogState.mailto}
                onClick={onClose}
              >
                Open email draft
              </a>
              <button
                type="button"
                className="button button-soft cursor-pointer"
                onClick={() => handleCopyDraft(dialogState.body, dialogState.subject)}
              >
                Copy enquiry
              </button>
            </div>
            {copyStatus && (
              <p className="copy-status" role="status">
                {copyStatus}
              </p>
            )}
          </>
        )}

        {/* 4. Policy View */}
        {dialogState.type === "policy" && (
          <>
            {POLICIES[dialogState.policyKey].text.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </>
        )}
      </div>
    </dialog>
  );
};
