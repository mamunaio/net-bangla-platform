"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Phone, ArrowRight } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { SERVICE_CATEGORIES } from "@/lib/services";
import { Button } from "@/components/ui/Button";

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

  const handleTalkClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    openEnquiry("Business operations", e.currentTarget);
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
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-30 md:hidden animate-in fade-in duration-200 pointer-events-auto"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className="pointer-events-auto md:hidden absolute top-full left-3 right-3 sm:left-6 sm:right-6 mt-2 max-w-[1300px] mx-auto bg-white/98 backdrop-blur-2xl border border-slate-200/90 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.14)] p-6 z-40 max-h-[calc(100vh-100px)] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-150 text-slate-900"
      >
        <nav className="flex flex-col space-y-3 font-sans text-[15px] font-medium text-slate-700">
          {/* 1. Services Collapsible Accordion (Synchronized with Desktop Primary Order) */}
          <div className="border-b border-slate-100">
            <button
              type="button"
              onClick={() => setServicesExpanded((prev) => !prev)}
              aria-expanded={servicesExpanded}
              className="w-full py-2.5 flex items-center justify-between text-left text-slate-700 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg cursor-pointer"
            >
              <span className="font-semibold text-slate-900">Services (12 Capabilities)</span>
              {servicesExpanded ? (
                <ChevronUp className="w-4 h-4 text-cyan-600" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {servicesExpanded && (
              <div className="pb-3 pl-3 space-y-3 animate-in fade-in duration-150">
                {SERVICE_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="pt-2">
                    <div className="font-sans text-[11.5px] uppercase tracking-wider text-cyan-800 font-bold mb-1.5">
                      {cat.title}
                    </div>
                    <ul className="space-y-1.5 pl-2 border-l border-slate-200">
                      {cat.services.map((svc) => (
                        <li key={svc.title}>
                          <Link
                            href={`/#capability-${cat.id}`}
                            onClick={() => handleAnchorClick(`/#capability-${cat.id}`)}
                            className="block text-[13px] text-slate-600 hover:text-slate-950 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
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

          {/* 2. About Us */}
          <Link
            href="/about"
            onClick={onClose}
            className={`py-2.5 border-b border-slate-100 flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg ${
              pathname === "/about" ? "text-cyan-700 font-semibold" : "hover:text-slate-950"
            }`}
          >
            <span>About us</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </Link>

          {/* 3. Achievements */}
          <button
            type="button"
            onClick={() => handleAnchorClick("/#achievements")}
            className="w-full py-2.5 border-b border-slate-100 flex items-center justify-between text-left text-slate-700 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg cursor-pointer"
          >
            <span>Achievements</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </button>

          {/* 4. Experience */}
          <button
            type="button"
            onClick={() => handleAnchorClick("/#experience")}
            className="w-full py-2.5 border-b border-slate-100 flex items-center justify-between text-left text-slate-700 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg cursor-pointer"
          >
            <span>Experience</span>
            <ArrowRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
          </button>
        </nav>

        <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
          <a
            href="tel:+8801970711632"
            className="flex items-center gap-2 text-[13.5px] font-sans font-medium text-slate-700 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-lg px-2 py-1"
          >
            <Phone className="w-4 h-4 text-cyan-600" aria-hidden="true" />
            <span>+880 1970 711632</span>
          </a>

          <Button
            variant="primary"
            size="md"
            className="w-full justify-center bg-slate-950 hover:bg-slate-900 active:scale-[0.98] text-white shadow-md border border-slate-800"
            onClick={handleTalkClick}
          >
            Let’s talk
          </Button>
        </div>
      </div>
    </>
  );
};
