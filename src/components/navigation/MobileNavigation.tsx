"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, ArrowUpRight } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { SERVICE_CATEGORIES } from "@/lib/services";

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
    openEnquiry(undefined, e.currentTarget);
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
    <div
      id="mobile-navigation"
      className="md:hidden absolute top-[76px] left-0 right-0 bg-white border-b border-[#dde5ed] shadow-[0_20px_30px_rgba(19,32,58,0.12)] p-6 z-40 max-h-[calc(100vh-76px)] overflow-y-auto animate-in fade-in duration-150"
    >
      <nav className="flex flex-col space-y-4 text-[15px] font-medium text-[#102b40]">
        <Link
          href="/about"
          onClick={onClose}
          className={`py-2 border-b border-slate-100 ${
            pathname === "/about" ? "text-[#14628e] font-semibold" : "hover:text-[#14628e]"
          }`}
        >
          About us
        </Link>

        {/* Services Dropdown in Mobile */}
        <div className="border-b border-slate-100 pb-2">
          <button
            type="button"
            onClick={() => setServicesExpanded(!servicesExpanded)}
            aria-expanded={servicesExpanded}
            aria-controls="mobile-services-panel"
            className="w-full flex items-center justify-between py-2 text-left font-medium hover:text-[#14628e] cursor-pointer"
          >
            <span>Services</span>
            {servicesExpanded ? (
              <ChevronUp className="w-4 h-4 text-[#14628e]" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500" aria-hidden="true" />
            )}
          </button>

          {servicesExpanded && (
            <div
              id="mobile-services-panel"
              role="region"
              aria-label="Services capabilities and sub-services"
              className="pl-3 pt-2 pb-1 space-y-4 bg-[#f8fafc] p-3 rounded-md mt-1 border border-slate-200"
            >
              {SERVICE_CATEGORIES.map((cat) => (
                <div key={cat.id}>
                  <Link
                    href={cat.anchor}
                    onClick={() => handleAnchorClick(cat.anchor)}
                    className="block text-[13px] font-semibold text-[#102b40] hover:text-[#14628e] transition-colors"
                  >
                    {cat.number} {cat.title} ↗
                  </Link>
                  <div className="pl-2 mt-1.5 space-y-1.5 flex flex-col text-[11px] text-[#566776]">
                    {cat.services.map((svc) => (
                      <Link
                        key={svc.title}
                        href={svc.href}
                        onClick={() => handleAnchorClick(svc.href)}
                        className="hover:text-[#14628e] hover:underline transition-colors"
                      >
                        • {svc.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/#automation"
          onClick={() => handleAnchorClick("#automation")}
          className="py-2 border-b border-slate-100 hover:text-[#14628e]"
        >
          AI Automation
        </Link>

        <Link
          href="/#sectors"
          onClick={() => handleAnchorClick("#sectors")}
          className="py-2 border-b border-slate-100 hover:text-[#14628e]"
        >
          Sectors
        </Link>

        <Link
          href="/#experience"
          onClick={() => handleAnchorClick("#experience")}
          className="py-2 border-b border-slate-100 hover:text-[#14628e]"
        >
          Our experience
        </Link>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleTalkClick}
            className="group w-full min-h-[46px] px-6 py-3 bg-gradient-to-b from-[#176fa3] to-[#105680] hover:from-[#1b7db7] hover:to-[#136494] text-white text-[13px] font-semibold flex items-center justify-between rounded-[11px] cursor-pointer shadow-[0_2px_8px_rgba(10,45,70,0.22)] active:scale-[0.98] transition-all"
          >
            <span>Let’s talk</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </div>
  );
};
