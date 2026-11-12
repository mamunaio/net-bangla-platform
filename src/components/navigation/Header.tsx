"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { ServicesMegaMenu } from "./ServicesMegaMenu";
import { MobileNavigation } from "./MobileNavigation";
import { Button } from "@/components/ui/Button";

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement>(null);

  // Passive scroll listener for subtle header elevation
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 15);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsMegaOpen(false);
    setIsMobileOpen(false);
  }

  // Click outside to dismiss mega menu
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setIsMegaOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Keyboard navigation: Escape key closes mega menu and returns focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isMegaOpen) {
          setIsMegaOpen(false);
          servicesBtnRef.current?.focus();
        }
        if (isMobileOpen) {
          setIsMobileOpen(false);
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMegaOpen, isMobileOpen]);

  // Focusout handling: if focus moves outside header, close mega menu
  const handleFocusOut = (e: React.FocusEvent) => {
    if (headerRef.current && !headerRef.current.contains(e.relatedTarget as Node)) {
      setIsMegaOpen(false);
    }
  };

  const toggleMega = () => {
    setIsMegaOpen((prev) => !prev);
    if (isMobileOpen) setIsMobileOpen(false);
  };

  const toggleMobile = () => {
    setIsMobileOpen((prev) => !prev);
    if (isMegaOpen) setIsMegaOpen(false);
  };

  return (
    <header
      ref={headerRef}
      onBlur={handleFocusOut}
      className={`sticky top-0 z-40 w-full transition-all duration-200 bg-[#faf9f5]/95 backdrop-blur-md border-b border-[#e8e7e1] ${
        isScrolled ? "shadow-[0_4px_20px_rgba(24,24,27,0.04)]" : ""
      }`}
    >
      <div className="site-wrap">
        <div className="flex items-center justify-between h-[68px] sm:h-[76px]">
          {/* Left: Brand Identity */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18181b] rounded-md py-1"
            aria-label="Net Bangla Limited home"
          >
            <div className="relative w-[138px] sm:w-[155px] h-[34px] sm:h-[38px] flex items-center">
              <Image
                src="/brand/net-bangla-logo.png"
                alt="Net Bangla Limited"
                fill
                priority
                sizes="(max-width: 640px) 138px, 155px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Center: Restrained Editorial Navigation (Desktop) */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2 text-[12px] font-mono uppercase tracking-[0.08em]"
          >
            {/* Services Dropdown Trigger */}
            <button
              ref={servicesBtnRef}
              type="button"
              onClick={toggleMega}
              aria-expanded={isMegaOpen}
              aria-controls="services-menu"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-[6px] font-medium transition-colors cursor-pointer ${
                isMegaOpen
                  ? "text-[#18181b] bg-black/[0.05]"
                  : "text-[#575961] hover:text-[#18181b] hover:bg-black/[0.03]"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isMegaOpen ? "rotate-180 text-[#18181b]" : "text-[#8c8c93]"
                }`}
                aria-hidden="true"
              />
            </button>

            <Link
              href="/about"
              className={`px-3 py-2 rounded-[6px] font-medium transition-colors ${
                pathname === "/about"
                  ? "text-[#18181b] bg-black/[0.05] font-semibold"
                  : "text-[#575961] hover:text-[#18181b] hover:bg-black/[0.03]"
              }`}
            >
              About us
            </Link>

            <Link
              href="/#sectors"
              className="px-3 py-2 rounded-[6px] font-medium text-[#575961] hover:text-[#18181b] hover:bg-black/[0.03] transition-colors"
            >
              Sectors
            </Link>

            <Link
              href="/#experience"
              className="px-3 py-2 rounded-[6px] font-medium text-[#575961] hover:text-[#18181b] hover:bg-black/[0.03] transition-colors"
            >
              Experience
            </Link>
          </nav>

          {/* Right: Direct Telephone & Distinguished Primary CTA */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="tel:+8801970711632"
              className="hidden lg:flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#6b6d76] hover:text-[#18181b] transition-colors px-2 py-1.5"
              aria-label="Direct telephone line: +880 1970 711632"
            >
              <Phone className="w-3.5 h-3.5 text-[#5c4eb4]" />
              <span>+880 1970 711632</span>
            </a>

            <div className="hidden sm:block">
              <Button
                variant="primary"
                size="sm"
                onClick={(e) => openEnquiry("Business operations", e.currentTarget)}
              >
                Let’s talk
              </Button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={toggleMobile}
              aria-expanded={isMobileOpen}
              aria-label="Toggle navigation"
              className="md:hidden p-2 rounded-[7px] text-[#18181b] hover:bg-black/[0.04] transition-colors cursor-pointer"
            >
              {isMobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Services Dropdown Panel */}
      <ServicesMegaMenu isOpen={isMegaOpen} onClose={() => setIsMegaOpen(false)} />

      {/* Mobile Navigation Drawer */}
      <MobileNavigation
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        pathname={pathname}
      />
    </header>
  );
};
