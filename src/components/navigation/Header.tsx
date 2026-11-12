"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { ServicesMegaMenu } from "./ServicesMegaMenu";
import { MobileNavigation } from "./MobileNavigation";

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement>(null);

  // Passive scroll listener for header elevation
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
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
    <>
      {/* High-Utility Compact Topbar */}
      <div className="bg-[#071726] text-[#9bb3c7] text-[11px] py-2 px-4 sm:px-8 border-b border-[#122a42]">
        <div className="site-wrap flex items-center justify-between gap-4">
          {/* Left: Organization Identity & Scope */}
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-semibold text-white tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" aria-hidden="true" />
              <span>Net Bangla Limited</span>
            </span>
            <span className="hidden sm:inline h-3 w-px bg-white/20" aria-hidden="true" />
            <span className="hidden sm:inline text-[#8aa5be] text-[10px] uppercase tracking-wider">
              BPO & Technology Services
            </span>
          </div>

          {/* Right: Verified Contact & Fast Action */}
          <div className="flex items-center gap-3 sm:gap-4 text-[11px]">
            <a
              href="tel:+8801970711632"
              className="flex items-center gap-1.5 text-[#b0c8dc] hover:text-white transition-colors"
              aria-label="Direct telephone line"
            >
              <Phone className="w-3 h-3 text-[#38bdf8]" aria-hidden="true" />
              <span className="font-medium">+880 1970 711632</span>
            </a>

            <span className="hidden md:inline h-3 w-px bg-white/20" aria-hidden="true" />

            <span className="hidden md:flex items-center gap-1 text-[#8aa5be]">
              <MapPin className="w-3 h-3 text-[#8aa5be]" aria-hidden="true" />
              <span>Dhaka, Bangladesh</span>
            </span>

            <span className="h-3 w-px bg-white/20" aria-hidden="true" />

            <button
              type="button"
              onClick={(e) => openEnquiry("Business operations", e.currentTarget)}
              className="font-semibold text-[#38bdf8] hover:text-white transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        ref={headerRef}
        onBlur={handleFocusOut}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(8,30,50,0.07)] border-b border-[#dde5ed]"
            : "bg-white/85 backdrop-blur-md border-b border-[#dde5ed]"
        }`}
      >
        <div className="site-wrap">
          <div className="flex items-center justify-between h-[76px] md:h-[88px] gap-6">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center py-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14628e] rounded-sm shrink-0"
              aria-label="Net Bangla Limited home"
            >
              <Image
                src="/brand/net-bangla-logo.png"
                alt="Net Bangla Limited"
                width={2048}
                height={722}
                priority
                sizes="(max-width: 768px) 130px, 156px"
                className="w-[130px] sm:w-[135px] md:w-[156px] h-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation Links with animated active/hover indicator */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-[13px] font-medium text-[#102b40]">
              <Link
                href="/about"
                className={`px-3.5 py-1.5 rounded-[8px] transition-all duration-200 ${
                  pathname === "/about"
                    ? "bg-[#e8f2f8] text-[#0f4e73] font-semibold shadow-2xs"
                    : "text-[#102b40] hover:text-[#0f4e73] hover:bg-[#f0f6fa]"
                }`}
              >
                About us
              </Link>

              {/* Services Mega Menu Toggle */}
              <button
                ref={servicesBtnRef}
                type="button"
                onClick={toggleMega}
                aria-expanded={isMegaOpen}
                aria-controls="services-menu"
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] transition-all duration-200 cursor-pointer ${
                  isMegaOpen
                    ? "bg-[#e8f2f8] text-[#0f4e73] font-semibold shadow-2xs"
                    : "text-[#102b40] hover:text-[#0f4e73] hover:bg-[#f0f6fa]"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isMegaOpen ? "rotate-180 text-[#0f4e73]" : "text-slate-500"
                  }`}
                  aria-hidden="true"
                />
              </button>

              <Link
                href="/#automation"
                className="px-3.5 py-1.5 rounded-[8px] text-[#102b40] hover:text-[#0f4e73] hover:bg-[#f0f6fa] transition-all duration-200"
              >
                AI Automation
              </Link>

              <Link
                href="/#sectors"
                className="hidden lg:inline-block px-3.5 py-1.5 rounded-[8px] text-[#102b40] hover:text-[#0f4e73] hover:bg-[#f0f6fa] transition-all duration-200"
              >
                Sectors
              </Link>

              <Link
                href="/#experience"
                className="hidden lg:inline-block px-3.5 py-1.5 rounded-[8px] text-[#102b40] hover:text-[#0f4e73] hover:bg-[#f0f6fa] transition-all duration-200"
              >
                Our experience
              </Link>

              {/* Refined Contemporary CTA Button */}
              <button
                type="button"
                onClick={(e) => openEnquiry(undefined, e.currentTarget)}
                className="group ml-3 inline-flex items-center gap-2 min-h-[44px] px-5 py-2 bg-gradient-to-b from-[#176fa3] to-[#105680] hover:from-[#1b7db7] hover:to-[#136494] text-white text-[12px] font-semibold rounded-[10px] cursor-pointer shadow-[0_2px_8px_rgba(10,45,70,0.2),inset_0_1px_0_rgba(255,255,255,0.22)] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2"
              >
                <span>Let’s talk</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </nav>

            {/* Mobile Hamburger Toggle (>=44px touch target) */}
            <button
              type="button"
              onClick={toggleMobile}
              aria-label="Toggle navigation"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation"
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-[#102b40] hover:text-[#14628e] hover:bg-[#f0f5f9] rounded-[8px] transition-colors cursor-pointer"
            >
              {isMobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Services Mega Menu */}
        <ServicesMegaMenu
          isOpen={isMegaOpen}
          onClose={() => setIsMegaOpen(false)}
        />

        {/* Mobile Navigation Drawer */}
        <MobileNavigation
          isOpen={isMobileOpen}
          onClose={() => setIsMobileOpen(false)}
          pathname={pathname}
        />
      </header>
    </>
  );
};
