"use client";

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { useEnquiry } from "@/context/EnquiryContext";
import {
  X,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Phone,
  Clock,
  Building2,
  Loader2,
} from "lucide-react";

const STANDARD_SERVICES = [
  "Strategic Outsourcing Consultation",
  "BPO & Omnichannel Contact Center",
  "Finance & Accounting (F&A) BPO",
  "Data Analytics & AI Automation",
  "Full-Stack Web & Software Engineering",
  "Cloud Infrastructure & ITES",
  "B2B & B2C Lead Generation",
  "Regulated Industry Sector Consultation",
  "Custom Enterprise SLA Consultation",
];

const TIMEFRAME_OPTIONS = [
  "Immediate (Within 48 hours)",
  "Within 1–2 weeks",
  "RFP Tender / Next Month",
  "General Strategic Exploration",
];

export const EnquiryDialog: React.FC = () => {
  const {
    isOpen,
    initialService,
    openCount,
    closeEnquiry,
    invokingElement,
  } = useEnquiry();

  const [selectedService, setSelectedService] = useState(initialService || STANDARD_SERVICES[0]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    timeframe: TIMEFRAME_OPTIONS[1],
    message: "",
  });

  const [prevOpenCount, setPrevOpenCount] = useState(openCount);
  if (prevOpenCount !== openCount) {
    setPrevOpenCount(openCount);
    setIsSubmitted(false);
    setIsSubmitting(false);
    setSelectedService(initialService || STANDARD_SERVICES[0]);
  }

  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const isPreviouslyOpenRef = useRef(false);
  const originalOverflowRef = useRef<string | null>(null);

  // Dynamically ensure the invoking context service is always present in options
  const availableServices = useMemo(() => {
    if (selectedService && !STANDARD_SERVICES.includes(selectedService)) {
      return [selectedService, ...STANDARD_SERVICES];
    }
    return STANDARD_SERVICES;
  }, [selectedService]);

  // Restore original body overflow style on unmount
  useEffect(() => {
    return () => {
      if (originalOverflowRef.current !== null) {
        document.body.style.overflow = originalOverflowRef.current;
        originalOverflowRef.current = null;
      }
    };
  }, []);

  // Synchronize modal state, focus, and scroll
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      isPreviouslyOpenRef.current = true;

      if (originalOverflowRef.current === null) {
        originalOverflowRef.current = document.body.style.overflow;
        document.body.style.overflow = "hidden";
      }

      if (!dialog.open) {
        dialog.showModal();
      }

      requestAnimationFrame(() => {
        nameInputRef.current?.focus();
      });
    } else {
      if (dialog.open) {
        dialog.close();
      }

      if (originalOverflowRef.current !== null) {
        document.body.style.overflow = originalOverflowRef.current;
        originalOverflowRef.current = null;
      }

      if (isPreviouslyOpenRef.current) {
        isPreviouslyOpenRef.current = false;

        if (invokingElement && document.contains(invokingElement)) {
          invokingElement.focus();
        } else {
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
            const fallbackLink = document.querySelector<HTMLElement>(
              'header a[href="/"], header a[href="/about"], header a'
            );
            fallbackLink?.focus();
          }
        }
      }
    }
  }, [isOpen, openCount, initialService, invokingElement]);

  const handleCancel = useCallback(
    (e: React.SyntheticEvent<HTMLDialogElement, Event>) => {
      e.preventDefault();
      closeEnquiry();
    },
    [closeEnquiry]
  );

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      closeEnquiry();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Smooth transition into enterprise confirmation
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 400);
  };

  return (
    <dialog
      ref={dialogRef}
      id="enquiry-dialog"
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      aria-labelledby="enquiry-dialog-title"
    >
      <div
        className="flex flex-col max-h-[90vh] bg-white overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="document"
      >
        {/* Pinned Header */}
        <div className="p-6 sm:p-7 border-b border-slate-200 bg-slate-50/75 flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-200/80 text-slate-800 text-xs font-semibold uppercase tracking-wider mb-2">
              <Clock className="w-3.5 h-3.5 text-cyan-700" aria-hidden="true" />
              <span>Enterprise Consultation &bull; 4-Hour Response SLA</span>
            </div>
            <h2
              id="enquiry-dialog-title"
              className="font-sans text-xl sm:text-2xl font-bold text-slate-950 tracking-tight m-0"
            >
              Schedule an Executive Consultation
            </h2>
            <p className="font-sans text-xs sm:text-sm text-slate-600 mt-1 m-0">
              Initiate a direct briefing with our Dhaka client operations and technical architecture leadership.
            </p>
          </div>

          <button
            type="button"
            onClick={closeEnquiry}
            aria-label="Close consultation modal"
            className="w-9 h-9 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-950 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 transition-colors cursor-pointer flex items-center justify-center shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-6 sm:p-7">
          {isSubmitted ? (
            <div className="py-8 text-center space-y-5">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-200 flex items-center justify-center mx-auto shadow-2xs">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-sans text-xl font-bold text-slate-950 m-0 mb-2">
                  Consultation Request Received
                </h3>
                <p className="font-sans text-sm text-slate-600 max-w-md mx-auto leading-relaxed m-0">
                  Thank you, <strong className="text-slate-900">{formData.name || "partner"}</strong>. An Enterprise Solutions Director from Net Bangla Limited has received your operational brief for <strong className="text-slate-900">{formData.organization || "your organization"}</strong> and will reach out at <strong className="text-slate-900">{formData.email}</strong> within 4 business hours.
                </p>
              </div>

              {/* Direct Escalation Box */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 max-w-md mx-auto text-left text-xs text-slate-600 space-y-1.5">
                <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-cyan-600" aria-hidden="true" />
                  <span>Immediate Escalation Hotline</span>
                </div>
                <p className="m-0 text-slate-600">
                  For urgent multi-seat deployments or active RFP dockets, connect directly with our operations desk:{" "}
                  <a href="tel:+8801970711632" className="text-cyan-700 font-bold hover:underline">
                    +88 01970 711632
                  </a>
                </p>
              </div>

              <div className="pt-3 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="px-4 py-2.5 border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-950 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 transition-colors cursor-pointer"
                >
                  Edit Request Parameters
                </button>
                <button
                  type="button"
                  onClick={closeEnquiry}
                  className="px-5 py-2.5 bg-slate-900 text-xs font-semibold text-white hover:bg-slate-800 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 transition-colors cursor-pointer"
                >
                  Return to Overview
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans">
              {/* Row 1: Name & Organization */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Full Name <span className="text-red-500">*</span>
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
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-slate-950 placeholder:text-slate-400 bg-white focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-org"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Enterprise / Organization <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="enquiry-org"
                    required
                    name="organization"
                    autoComplete="organization"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="e.g. Robi Axiata / Standard Chartered"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-slate-950 placeholder:text-slate-400 bg-white focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 transition-colors"
                  />
                </div>
              </div>

              {/* Row 2: Work Email & Phone / WhatsApp */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Corporate Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    spellCheck={false}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@organization.com"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-slate-950 placeholder:text-slate-400 bg-white focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Phone / WhatsApp Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    required
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+880 1711 000000"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-slate-950 placeholder:text-slate-400 bg-white focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 transition-colors"
                  />
                </div>
              </div>

              {/* Row 3: Service Domain & Preferred Timeframe */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Service Line Focus
                  </label>
                  <select
                    id="enquiry-service"
                    name="service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-slate-950 bg-white focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 transition-colors cursor-pointer"
                  >
                    {availableServices.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-timeframe"
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Target Briefing Window
                  </label>
                  <select
                    id="enquiry-timeframe"
                    name="timeframe"
                    value={formData.timeframe}
                    onChange={(e) => setFormData({ ...formData, timeframe: e.target.value })}
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-slate-950 bg-white focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 transition-colors cursor-pointer"
                  >
                    {TIMEFRAME_OPTIONS.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 4: Operational Objectives */}
              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-semibold text-slate-800 mb-1.5"
                >
                  Operational Objectives &amp; Requirements <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  required
                  name="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Briefly describe your seat scale, SLA targets, current operational bottlenecks, or RFP timeline…"
                  className="w-full min-h-[96px] p-3 rounded-lg border border-slate-300 text-sm text-slate-950 placeholder:text-slate-400 bg-white focus:outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-500/20 transition-colors resize-y"
                />
              </div>

              {/* Submit Action */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] px-6 py-3 bg-slate-950 hover:bg-slate-900 active:bg-slate-800 disabled:opacity-70 text-white text-sm font-semibold rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Transmitting Consultation Request…</span>
                    </>
                  ) : (
                    <>
                      <span>Request Executive Consultation</span>
                      <ArrowRight className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Pinned Enterprise Trust Footer */}
        <div className="p-3.5 sm:p-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>Mutual NDA Enforced &bull; BTRC Licensed Telecom/BPO Operator</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <span>Direct Line:</span>
            <a href="tel:+8801970711632" className="text-slate-900 font-semibold hover:text-cyan-700">
              +88 01970 711632
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
};
