"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Phone, ArrowRight, FileText } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { MEGA_MENU_TAXONOMY } from "./ServicesMegaMenu";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
  pathname,
}) => {
  const { openEnquiry } = useEnquiry();
  const [servicesExpanded, setServicesExpanded] = useState(false);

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
      {/* Fixed Backdrop Scrim for Focus Isolation */}
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-30 xl:hidden animate-in fade-in duration-200 pointer-events-auto"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className="pointer-events-auto xl:hidden absolute top-full left-3 right-3 sm:left-6 sm:right-6 mt-2 max-w-[1300px] mx-auto bg-[#06152b]/98 backdrop-blur-2xl border border-slate-700/90 rounded-2xl shadow-[0_24px_55px_rgba(6,21,43,0.7)] p-6 z-40 max-h-[calc(100vh-100px)] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-150 text-slate-100"
      >
        <nav className="flex flex-col space-y-2 font-sans text-[15px] font-medium text-slate-300">

          {/* 1. About */}
          <Link
            href="/about"
            onClick={onClose}
            className={`py-2.5 border-b border-slate-800/90 flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg ${pathname === "/about" ? "text-cyan-400 font-bold" : "text-slate-200 hover:text-white"
              }`}
          >
            <span>About</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </Link>

          {/* 2. Services Collapsible Accordion (5 Columns from Image 3) */}
          <div className="border-b border-slate-800/90 pb-1">
            <button
              type="button"
              onClick={() => setServicesExpanded((prev) => !prev)}
              aria-expanded={servicesExpanded}
              className="w-full py-2.5 flex items-center justify-between text-left text-slate-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg cursor-pointer"
            >
              <span className="font-semibold text-white">Services Portfolio</span>
              {servicesExpanded ? (
                <ChevronUp className="w-4 h-4 text-cyan-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {servicesExpanded && (
              <div className="pb-3 pl-2 space-y-3 animate-in fade-in duration-150">
                {MEGA_MENU_TAXONOMY.map((col) => (
                  <div key={col.id} className="pt-2">
                    <div className="font-sans text-[12px] uppercase tracking-wider text-cyan-400 font-bold mb-1.5">
                      {col.title}
                    </div>
                    <ul className="space-y-1 pl-2 border-l border-slate-800">
                      {col.services.map((svc) => (
                        <li key={svc.title}>
                          <Link
                            href={svc.href}
                            onClick={() => handleAnchorClick(svc.href)}
                            className="block text-[13px] text-slate-300 hover:text-white py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
                          >
                            {svc.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 3. AI Automation (Featured Highlight Pill) */}
          <div className="py-2 border-b border-slate-800/90">
            <Link
              href="/#capability-ai"
              onClick={() => handleAnchorClick("/#capability-ai")}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-sans text-xs font-semibold tracking-wide shadow-[0_0_15px_rgba(37,99,235,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <span>AI Automation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 4. Success Story */}
          <button
            type="button"
            onClick={() => handleAnchorClick("/#achievements")}
            className="w-full py-2.5 border-b border-slate-800/90 flex items-center justify-between text-left text-slate-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg cursor-pointer"
          >
            <span>Success Story</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </button>

          {/* 5. Sales Enquiry */}
          <button
            type="button"
            onClick={handleSalesEnquiryClick}
            className="w-full py-2.5 border-b border-slate-800/90 flex items-center justify-between text-left text-slate-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg cursor-pointer"
          >
            <span>Sales Enquiry</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </button>

          {/* 6. Technology Partners */}
          <button
            type="button"
            onClick={() => handleAnchorClick("/#credentials")}
            className="w-full py-2.5 border-b border-slate-800/90 flex items-center justify-between text-left text-slate-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg cursor-pointer"
          >
            <span>Technology Partners</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </button>

          {/* 7. Contact */}
          <button
            type="button"
            onClick={() => handleAnchorClick("/#experience")}
            className="w-full py-2.5 border-b border-slate-800/90 flex items-center justify-between text-left text-slate-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg cursor-pointer"
          >
            <span>Contact</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </button>

        </nav>

        <div className="mt-6 pt-4 border-t border-slate-800 space-y-3">
          {/* Business Profile CTA Button (Matching Image 2) */}
          <button
            type="button"
            onClick={handleProfileClick}
            className="w-full py-3 px-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white font-sans text-sm font-bold shadow-[0_4px_16px_rgba(37,99,235,0.4)] flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <FileText className="w-4 h-4 text-blue-100" />
            <span>Business Profile</span>
            <ArrowRight className="w-4 h-4 text-blue-100" />
          </button>

          {/* Direct Dial Link */}
          <a
            href="tel:+8801970711632"
            className="flex items-center justify-center gap-2 py-2 text-xs font-mono text-cyan-300 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Direct Desk: +880 1970 711632</span>
          </a>
        </div>
      </div>
    </>
  );
};
