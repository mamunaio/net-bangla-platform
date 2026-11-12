"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { useEnquiry } from "@/context/EnquiryContext";
import { X, AlertCircle, CheckCircle2 } from "lucide-react";

export const EnquiryDialog: React.FC = () => {
  const {
    isOpen,
    initialService,
    openCount,
    closeEnquiry,
    invokingElement,
  } = useEnquiry();

  const [selectedService, setSelectedService] = useState(initialService);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [prevOpenCount, setPrevOpenCount] = useState(openCount);
  if (prevOpenCount !== openCount) {
    setPrevOpenCount(openCount);
    setIsSubmitted(false);
    setSelectedService(initialService);
  }

  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const isPreviouslyOpenRef = useRef(false);
  const originalOverflowRef = useRef<string | null>(null);

  // Restore original body overflow style on unmount as well
  useEffect(() => {
    return () => {
      if (originalOverflowRef.current !== null) {
        document.body.style.overflow = originalOverflowRef.current;
        originalOverflowRef.current = null;
      }
    };
  }, []);

  // Synchronize modal state, reset submission, and manage focus & scroll
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      isPreviouslyOpenRef.current = true;

      // Lock body scroll while preserving previous style
      if (originalOverflowRef.current === null) {
        originalOverflowRef.current = document.body.style.overflow;
        document.body.style.overflow = "hidden";
      }

      // Open native modal (provides built-in focus trap and background inertness)
      if (!dialog.open) {
        dialog.showModal();
      }

      // Focus first input field
      const timer = setTimeout(() => {
        nameInputRef.current?.focus();
      }, 50);

      return () => clearTimeout(timer);
    } else {
      // Close native dialog
      if (dialog.open) {
        dialog.close();
      }

      // Restore body scroll style
      if (originalOverflowRef.current !== null) {
        document.body.style.overflow = originalOverflowRef.current;
        originalOverflowRef.current = null;
      }

      // Only perform focus restoration after an actual modal close (NOT on initial mount)
      if (isPreviouslyOpenRef.current) {
        isPreviouslyOpenRef.current = false;

        if (invokingElement && document.contains(invokingElement)) {
          invokingElement.focus();
        } else {
          // When invoking control has unmounted (e.g. mobile "Let’s talk" in drawer),
          // restore focus to the visible mobile menu toggle button
          const mobileToggle = document.querySelector<HTMLButtonElement>(
            'button[aria-label="Toggle navigation"]'
          );
          if (
            mobileToggle &&
            typeof window !== "undefined" &&
            window.getComputedStyle(mobileToggle).display !== "none"
          ) {
            mobileToggle.focus();
          } else {
            // Deliberate focusable fallback
            const fallbackLink = document.querySelector<HTMLElement>(
              'header a[href="/"], header a[href="/about"], header a'
            );
            fallbackLink?.focus();
          }
        }
      }
    }
  }, [isOpen, openCount, initialService, invokingElement]);

  // Handle native cancel event (Escape key)
  const handleCancel = useCallback(
    (e: React.SyntheticEvent<HTMLDialogElement, Event>) => {
      e.preventDefault();
      closeEnquiry();
    },
    [closeEnquiry]
  );

  // Backdrop dismissal: clicks outside dialog inner bounding box close it
  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isInDialog =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;

    if (!isInDialog) {
      closeEnquiry();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Explicit demo mode: do not transmit or store data
    setIsSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      id="enquiry-dialog"
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      aria-labelledby="enquiry-dialog-title"
    >
      <div className="relative p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={closeEnquiry}
          aria-label="Close dialog"
          className="absolute top-6 right-6 text-2xl text-[#566776] hover:text-[#102b40] p-1.5 rounded hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-[11px] uppercase tracking-[2px] font-semibold text-[#42617f] mb-2">
          Start a conversation
        </div>

        <h2
          id="enquiry-dialog-title"
          className="text-[28px] sm:text-[34px] leading-tight font-normal tracking-[-1px] text-[#102b40] mb-2"
        >
          What’s your next step?
        </h2>

        {/* Explicit Demo Mode Banner */}
        <div className="flex items-start gap-2 bg-[#edf2f5] border border-[#d3dce1] p-3 rounded-md mb-6 text-[12px] text-[#566776]">
          <AlertCircle className="w-4 h-4 text-[#14628e] shrink-0 mt-0.5" />
          <span>
            <strong>UI Preview Mode:</strong> This form is an interactive design preview. Submissions are not transmitted or stored on any server.
          </span>
        </div>

        {isSubmitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 bg-[#e7f6f0] text-[#166534] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-medium text-[#102b40]">Preview Complete</h3>
            <p className="text-[13px] text-[#566776] max-w-sm mx-auto leading-relaxed">
              In the developed production website, this step will securely submit your enquiry to the Net Bangla client services team.
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="px-5 py-2.5 border border-[#ccd7e6] text-xs font-semibold text-[#102b40] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Edit form
              </button>
              <button
                type="button"
                onClick={closeEnquiry}
                className="px-5 py-2.5 bg-[#14628e] text-xs font-semibold text-white hover:bg-[#1784a0] transition-colors cursor-pointer"
              >
                Close preview
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="enquiry-name"
                className="block text-[12px] font-medium text-[#102b40] mb-1.5"
              >
                Your name <span className="text-red-500">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="enquiry-name"
                required
                name="name"
                autoComplete="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Ayesha Rahman"
                className="w-full px-3.5 py-3 border border-[#ccd7e6] rounded-[7px] text-[14px] text-[#102b40] bg-white focus:outline-none focus:border-[#14628e] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-email"
                className="block text-[12px] font-medium text-[#102b40] mb-1.5"
              >
                Work email <span className="text-red-500">*</span>
              </label>
              <input
                id="enquiry-email"
                required
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@organization.com"
                className="w-full px-3.5 py-3 border border-[#ccd7e6] rounded-[7px] text-[14px] text-[#102b40] bg-white focus:outline-none focus:border-[#14628e] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-service"
                className="block text-[12px] font-medium text-[#102b40] mb-1.5"
              >
                Interested in
              </label>
              <select
                id="enquiry-service"
                name="service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-3.5 py-3 border border-[#ccd7e6] rounded-[7px] text-[14px] text-[#102b40] bg-white focus:outline-none focus:border-[#14628e] transition-colors"
              >
                <optgroup label="Core Operating Areas">
                  <option value="Business operations">Business operations</option>
                  <option value="Technology & engineering">Technology & engineering</option>
                  <option value="Data & intelligent automation">Data & intelligent automation</option>
                  <option value="Public sector solutions">Government & public sector</option>
                </optgroup>
                <optgroup label="BPO & Operations">
                  <option value="BPO & Contact Center with CRM/CX">BPO & Contact Center with CRM/CX</option>
                  <option value="Finance & Accounting (F&A) BPO">Finance & Accounting (F&A) BPO</option>
                  <option value="IT BPO">IT BPO</option>
                </optgroup>
                <optgroup label="Software & Web">
                  <option value="Full Stack Website Development and UI/UX Design">Full Stack Website Development and UI/UX Design</option>
                  <option value="E-commerce Solutions">E-commerce Solutions</option>
                  <option value="Backend Development & Cloud Deployment (AWS / Azure)">Backend Development & Cloud Deployment (AWS / Azure)</option>
                </optgroup>
                <optgroup label="AI & Analytics">
                  <option value="AI-Powered Services">AI-Powered Services</option>
                  <option value="Data Analytics and Visualization">Data Analytics and Visualization</option>
                  <option value="Analytics Services & Business Intelligence (BI)">Analytics Services & Business Intelligence (BI)</option>
                </optgroup>
                <optgroup label="Growth & Security">
                  <option value="B2B & B2C Lead Generation (AI based)">B2B & B2C Lead Generation (AI based)</option>
                  <option value="Digital Marketing, Graphic & Branding">Digital Marketing, Graphic & Branding</option>
                  <option value="IT & Security Services">IT & Security Services</option>
                </optgroup>
              </select>
            </div>

            <div>
              <label
                htmlFor="enquiry-message"
                className="block text-[12px] font-medium text-[#102b40] mb-1.5"
              >
                Tell us a little about your project <span className="text-red-500">*</span>
              </label>
              <textarea
                id="enquiry-message"
                required
                name="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Briefly describe your objectives, timeframe, or operational requirements..."
                className="w-full h-24 px-3.5 py-2.5 border border-[#ccd7e6] rounded-[7px] text-[14px] text-[#102b40] bg-white focus:outline-none focus:border-[#14628e] transition-colors resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full min-h-[50px] px-6 py-3.5 bg-[#14628e] hover:bg-[#1784a0] active:translate-y-[1px] text-white text-[13px] font-semibold tracking-[0.1px] rounded-[7px] transition-all cursor-pointer flex items-center justify-center gap-3"
              >
                <span>Preview enquiry</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
};
