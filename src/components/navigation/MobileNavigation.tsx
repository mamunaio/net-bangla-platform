"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Phone, ArrowUpRight } from "lucide-react";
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
    <div
      id="mobile-navigation"
      className="md:hidden absolute top-[64px] left-0 right-0 bg-[#faf9f5] border-b border-[#e8e7e1] shadow-[0_20px_35px_rgba(24,24,27,0.1)] p-6 z-40 max-h-[calc(100vh-64px)] overflow-y-auto animate-in fade-in duration-150"
    >
      <nav className="flex flex-col space-y-3 font-sans text-[15px] font-medium text-[#18181b]">
        <Link
          href="/about"
          onClick={onClose}
          className={`py-2.5 border-b border-[#e8e7e1] flex items-center justify-between ${
            pathname === "/about" ? "text-[#5c4eb4] font-semibold" : "hover:text-[#5c4eb4]"
          }`}
        >
          <span>About us</span>
          <ArrowUpRight className="w-4 h-4 text-[#8c8c93]" />
        </Link>

        {/* Services Dropdown in Mobile */}
        <div className="border-b border-[#e8e7e1] pb-2">
          <button
            type="button"
            onClick={() => setServicesExpanded(!servicesExpanded)}
            aria-expanded={servicesExpanded}
            aria-controls="mobile-services-panel"
            className="w-full flex items-center justify-between py-2.5 text-left font-medium hover:text-[#5c4eb4] cursor-pointer"
          >
            <span>Our Services</span>
            {servicesExpanded ? (
              <ChevronUp className="w-4 h-4 text-[#5c4eb4]" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#8c8c93]" aria-hidden="true" />
            )}
          </button>

          {servicesExpanded && (
            <div
              id="mobile-services-panel"
              role="region"
              aria-label="Services capabilities and sub-services"
              className="pl-3 pt-3 pb-2 space-y-4 bg-white p-3.5 rounded-[10px] mt-2 border border-[#e8e7e1]"
            >
              {SERVICE_CATEGORIES.map((cat) => (
                <div key={cat.id}>
                  <Link
                    href={cat.anchor}
                    onClick={() => handleAnchorClick(cat.anchor)}
                    className="flex items-center justify-between text-[13px] font-semibold text-[#18181b] hover:text-[#5c4eb4] transition-colors"
                  >
                    <span>{cat.number} {cat.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8c8c93]" />
                  </Link>
                  <div className="pl-2 mt-2 space-y-1.5 flex flex-col text-[12px] text-[#575961]">
                    {cat.services.map((svc) => (
                      <Link
                        key={svc.title}
                        href={svc.href}
                        onClick={() => handleAnchorClick(svc.href)}
                        className="py-1 hover:text-[#18181b] transition-colors"
                      >
                        {svc.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/#sectors"
          onClick={() => handleAnchorClick("/#sectors")}
          className="py-2.5 border-b border-[#e8e7e1] flex items-center justify-between hover:text-[#5c4eb4]"
        >
          <span>Sectors</span>
          <ArrowUpRight className="w-4 h-4 text-[#8c8c93]" />
        </Link>

        <Link
          href="/#experience"
          onClick={() => handleAnchorClick("/#experience")}
          className="py-2.5 border-b border-[#e8e7e1] flex items-center justify-between hover:text-[#5c4eb4]"
        >
          <span>Client Experience</span>
          <ArrowUpRight className="w-4 h-4 text-[#8c8c93]" />
        </Link>

        <div className="pt-4 flex flex-col gap-3">
          <a
            href="tel:+8801970711632"
            className="flex items-center gap-2.5 py-2 text-[13px] font-mono text-[#575961] hover:text-[#18181b]"
          >
            <Phone className="w-4 h-4 text-[#5c4eb4]" />
            <span>+880 1970 711632</span>
          </a>

          <Button
            variant="primary"
            size="md"
            onClick={handleTalkClick}
            className="w-full justify-between"
          >
            Let’s talk
          </Button>
        </div>
      </nav>
    </div>
  );
};
