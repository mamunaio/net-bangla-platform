"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  Phone,
  ArrowRight,
  FileText,
  X,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { MEGA_MENU_TAXONOMY } from "./ServicesMegaMenu";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
  pathname,
  triggerRef,
}) => {
  const { openEnquiry } = useEnquiry();
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Restore focus to toggle button when closed
  useEffect(() => {
    if (!isOpen && triggerRef?.current) {
      triggerRef.current.focus();
    }
  }, [isOpen, triggerRef]);

  // Focus trap inside drawer on open
  useEffect(() => {
    if (isOpen && drawerRef.current) {
      const firstFocusable = drawerRef.current.querySelector<HTMLElement>(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
      );
      firstFocusable?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleProfileClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    openEnquiry("Business Profile Request", e.currentTarget);
    onClose();
  };

  const handleSalesEnquiryClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    openEnquiry("Sales Enquiry", e.currentTarget);
    onClose();
  };

  const handleAnchorClick = (hashTarget: string) => {
    onClose();
    if (pathname === "/") {
      const targetId = hashTarget.replace("/#", "").replace("#", "");
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        const prefersReducedMotion =
          typeof window !== "undefined" &&
          typeof window.matchMedia === "function" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        targetEl.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    }
  };

  return (
    <>
      {/* Fixed Backdrop Scrim for Focus Isolation & Outside Click */}
      <div
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 xl:hidden animate-in fade-in duration-200 pointer-events-auto"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Mobile Navigation Drawer */}
      <div
        ref={drawerRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className="pointer-events-auto xl:hidden absolute top-full left-3 right-3 sm:left-6 sm:right-6 mt-2 max-w-[1380px] mx-auto bg-[#06152b] border border-slate-700/80 rounded-[18px] shadow-[0_24px_55px_rgba(0,0,0,0.85)] p-5 sm:p-6 z-50 max-h-[calc(100vh-110px)] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-150 text-slate-100 motion-reduce:transition-none motion-reduce:transform-none"
      >
        {/* Drawer Header with Title and Close Button */}
        <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-800">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Navigation Menu
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-8 h-8 rounded-[8px] flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex flex-col space-y-1 font-sans text-[15px] font-medium text-slate-300">
          {/* 1. About */}
          <Link
            href="/about"
            onClick={onClose}
            className={`min-h-[44px] py-2.5 px-2 border-b border-slate-800/90 flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg transition-colors ${
              pathname === "/about"
                ? "text-cyan-400 font-bold bg-white/[0.04]"
                : "text-slate-200 hover:text-white hover:bg-white/[0.03]"
            }`}
          >
            <span>About</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </Link>

          {/* 2. Services Collapsible Accordion (5 Columns with Icons) */}
          <div className="border-b border-slate-800/90 pb-1">
            <button
              type="button"
              onClick={() => setServicesExpanded((prev) => !prev)}
              aria-expanded={servicesExpanded}
              className="w-full min-h-[44px] py-2.5 px-2 flex items-center justify-between text-left text-slate-200 hover:text-white hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg cursor-pointer transition-colors"
            >
              <span className="font-semibold text-white">Services Portfolio</span>
              {servicesExpanded ? (
                <ChevronUp className="w-4 h-4 text-cyan-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {servicesExpanded && (
              <div className="pb-3 pl-2 sm:pl-3 space-y-3 animate-in fade-in duration-150">
                {MEGA_MENU_TAXONOMY.map((col) => {
                  const Icon = col.icon;
                  return (
                    <div key={col.id} className="pt-2">
                      <div className="flex items-center gap-2 mb-1.5">
                        <Icon className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                        <span className="font-sans text-[12px] uppercase tracking-wider text-cyan-400 font-bold">
                          {col.title}
                        </span>
                      </div>
                      <ul className="space-y-1 pl-3 border-l border-slate-800">
                        {col.services.map((svc) => (
                          <li key={svc.title}>
                            <Link
                              href={svc.href}
                              onClick={() => handleAnchorClick(svc.href)}
                              className="block text-[13px] text-slate-300 hover:text-white py-1 px-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded transition-colors"
                            >
                              {svc.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. AI Automation (Uniform Nav Row, No Permanent Blue Pill) */}
          <button
            type="button"
            onClick={() => handleAnchorClick("/#capability-ai")}
            className="w-full min-h-[44px] py-2.5 px-2 border-b border-slate-800/90 flex items-center justify-between text-left text-slate-200 hover:text-white hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg cursor-pointer transition-colors"
          >
            <span>AI Automation</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </button>

          {/* 4. Success Story */}
          <button
            type="button"
            onClick={() => handleAnchorClick("/#achievements")}
            className="w-full min-h-[44px] py-2.5 px-2 border-b border-slate-800/90 flex items-center justify-between text-left text-slate-200 hover:text-white hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg cursor-pointer transition-colors"
          >
            <span>Success Story</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </button>

          {/* 5. Sales Enquiry */}
          <button
            type="button"
            onClick={handleSalesEnquiryClick}
            className="w-full min-h-[44px] py-2.5 px-2 border-b border-slate-800/90 flex items-center justify-between text-left text-slate-200 hover:text-white hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg cursor-pointer transition-colors"
          >
            <span>Sales Enquiry</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </button>

          {/* 6. Technology Partners */}
          <button
            type="button"
            onClick={() => handleAnchorClick("/#credentials")}
            className="w-full min-h-[44px] py-2.5 px-2 border-b border-slate-800/90 flex items-center justify-between text-left text-slate-200 hover:text-white hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg cursor-pointer transition-colors"
          >
            <span>Technology Partners</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </button>

          {/* 7. Contact */}
          <button
            type="button"
            onClick={() => handleAnchorClick("/#experience")}
            className="w-full min-h-[44px] py-2.5 px-2 border-b border-slate-800/90 flex items-center justify-between text-left text-slate-200 hover:text-white hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg cursor-pointer transition-colors"
          >
            <span>Contact</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </button>
        </nav>

        <div className="mt-5 pt-4 border-t border-slate-800 space-y-3">
          {/* Business Profile CTA Button: 10px radius, restrained solid blue surface, separate arrow tile, direct PDF download */}
          <a
            href="/documents/Business-Profile_Net-Bangla-Limited_2025_GENERAL.pdf"
            download="Business-Profile_Net-Bangla-Limited_2025_GENERAL.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            aria-label="Download Net Bangla Limited Official Business Profile 2025 (PDF)"
            className="w-full h-[48px] min-h-[44px] px-4 rounded-[10px] bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-sans text-sm font-semibold border border-blue-400/30 flex items-center justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 transition-all select-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
          >
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-blue-100 flex-shrink-0" />
              <span>Business Profile</span>
            </div>
            <span className="w-7 h-7 rounded-[7px] bg-blue-700/80 border border-blue-400/20 flex items-center justify-center text-blue-100 flex-shrink-0">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>

          {/* Direct Dial Link with min 44px hit target */}
          <a
            href="tel:+8801970711632"
            className="min-h-[44px] flex items-center justify-center gap-2 py-2 text-xs font-mono text-cyan-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
          >
            <Phone className="w-3.5 h-3.5 text-cyan-400" />
            <span>Direct Desk: +880 1970 711632</span>
          </a>
        </div>
      </div>
    </>
  );
};
