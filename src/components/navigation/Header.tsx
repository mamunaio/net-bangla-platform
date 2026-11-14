"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight, FileText } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

import { ServicesMegaMenu } from "./ServicesMegaMenu";
import { MobileNavigation } from "./MobileNavigation";

export const Header: React.FC = () => {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Gliding capsule indicator for nav links
  const [hoveredNav, setHoveredNav] = useState({ left: 0, width: 0, opacity: 0 });

  const headerRef = useRef<HTMLDivElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement>(null);
  const navContainerRef = useRef<HTMLElement>(null);
  const megaTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (megaTimeoutRef.current) {
        clearTimeout(megaTimeoutRef.current);
      }
    };
  }, []);

  // Passive scroll listener for kinetic morphing flight deck
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on Esc key and restore focus if mega menu was open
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

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMegaOpen, isMobileOpen]);

  // Close mega menu on route change
  const prevPathnameRef = useRef(pathname);
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setIsMegaOpen(false);
      setIsMobileOpen(false);
    }
  }, [pathname]);

  const toggleMega = () => {
    setIsMegaOpen((prev) => !prev);
  };

  const toggleMobile = () => {
    setIsMobileOpen((prev) => !prev);
  };

  // Close mega menu when focus leaves the header
  const handleFocusOut = (e: React.FocusEvent<HTMLDivElement>) => {
    if (headerRef.current && !headerRef.current.contains(e.relatedTarget as Node)) {
      setIsMegaOpen(false);
    }
  };

  const handleNavMouseLeave = () => {
    setHoveredNav((prev) => ({ ...prev, opacity: 0 }));
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    megaTimeoutRef.current = setTimeout(() => {
      setIsMegaOpen(false);
    }, 200);
  };

  // Gliding capsule position handler (works on mouse hover and keyboard focus)
  const handleNavHover = (e: React.MouseEvent<HTMLElement> | React.FocusEvent<HTMLElement>) => {
    const el = e.currentTarget;
    setHoveredNav({
      left: el.offsetLeft,
      width: el.offsetWidth,
      opacity: 1,
    });
  };

  // Services hover handlers for seamless mega menu opening
  const handleServicesMouseEnter = (e: React.MouseEvent<HTMLElement> | React.FocusEvent<HTMLElement>) => {
    handleNavHover(e);
    if (megaTimeoutRef.current) {
      clearTimeout(megaTimeoutRef.current);
      megaTimeoutRef.current = null;
    }
    setIsMegaOpen(true);
  };

  const handleServicesMouseLeave = () => {
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    megaTimeoutRef.current = setTimeout(() => {
      setIsMegaOpen(false);
    }, 200);
  };

  const handleMegaMenuMouseEnter = () => {
    if (megaTimeoutRef.current) {
      clearTimeout(megaTimeoutRef.current);
      megaTimeoutRef.current = null;
    }
    setIsMegaOpen(true);
  };

  const handleMegaMenuMouseLeave = () => {
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    megaTimeoutRef.current = setTimeout(() => {
      setIsMegaOpen(false);
    }, 200);
  };

  const handleOtherNavHover = (e: React.MouseEvent<HTMLElement> | React.FocusEvent<HTMLElement>) => {
    handleNavHover(e);
    if (megaTimeoutRef.current) {
      clearTimeout(megaTimeoutRef.current);
      megaTimeoutRef.current = null;
    }
    setIsMegaOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full pt-2.5 sm:pt-3.5 px-3 sm:px-6 lg:px-8 pointer-events-none transition-[padding] duration-300">
      {/* 
        Sovereign Kinetic Flight Deck:
        Exact navigation items from user reference image (About, Services, AI Automation, Success Story, Sales Enquiry, Technology Partners, Contact, Business Profile).
        All items strictly single-line (whitespace-nowrap flex-shrink-0).
      */}
      <div
        ref={headerRef}
        onMouseLeave={handleNavMouseLeave}
        onBlur={handleFocusOut}
        className={`pointer-events-auto mx-auto rounded-full bg-[#06152b]/92 backdrop-blur-2xl border transition-[max-width,padding,background-color,border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] relative overflow-visible ${
          isScrolled
            ? "max-w-[1360px] px-4 sm:px-6 py-2 bg-[#06152b]/98 border-slate-600/90 shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.22),0_0_35px_rgba(6,182,212,0.1)] scale-[0.995]"
            : "max-w-[1420px] px-5 sm:px-8 py-2.5 sm:py-3 bg-[#06152b]/88 border-slate-700/80 shadow-[0_16px_45px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.16)] hover:border-slate-500/80 hover:shadow-[0_22px_60px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.25)]"
        }`}
      >
        <div className="flex items-center justify-between h-[52px] sm:h-[60px] relative z-10 gap-2 sm:gap-4 lg:gap-6">
          
          {/* Left: Sovereign Brand Identity */}
          <Link
            href="/"
            className="flex-shrink-0 flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] rounded-full px-1.5 py-1 transition-transform duration-200 hover:scale-[1.02]"
            aria-label="Net Bangla Limited home"
          >
            <div className={`relative transition-[width,height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center flex-shrink-0 ${
              isScrolled ? "w-[125px] sm:w-[150px] h-[32px] sm:h-[38px]" : "w-[135px] sm:w-[165px] h-[34px] sm:h-[40px]"
            }`}>
              <Image
                src="/brand/net-bangla-logo-white.svg"
                alt="Net Bangla Limited"
                fill
                priority
                sizes="(max-width: 640px) 135px, 165px"
                className="object-contain object-left transition-opacity duration-200 group-hover:opacity-95"
              />
            </div>
          </Link>

          {/* Center: Desktop Navigation Bar with exact structure from Image 2 */}
          <nav
            ref={navContainerRef}
            aria-label="Main navigation"
            onMouseLeave={() => setHoveredNav((prev) => ({ ...prev, opacity: 0 }))}
            className="hidden xl:flex items-center gap-1 sm:gap-1.5 p-1 rounded-full bg-slate-950/75 backdrop-blur-xl border border-white/[0.08] relative shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)] flex-shrink-0"
          >
            {/* Smooth Gliding Capsule Backdrop */}
            <div
              className="pointer-events-none absolute h-[32px] sm:h-[34px] rounded-full bg-white/[0.08] border border-white/[0.12] shadow-[0_2px_10px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.12)] transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] z-0"
              style={{
                left: `${hoveredNav.left}px`,
                width: `${hoveredNav.width}px`,
                opacity: hoveredNav.opacity,
                top: "50%",
                transform: "translateY(-50%)",
              }}
              aria-hidden="true"
            />

            {/* 1. About */}
            <Link
              href="/about"
              onMouseEnter={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              className={`relative z-10 flex-shrink-0 px-3.5 py-1.5 rounded-full font-sans text-[13.5px] font-medium whitespace-nowrap tracking-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] transition-colors duration-150 select-none ${
                pathname === "/about"
                  ? "text-cyan-400 font-bold drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <span className="whitespace-nowrap">About</span>
            </Link>

            {/* 2. Services Dropdown Trigger */}
            <button
              ref={servicesBtnRef}
              type="button"
              onClick={toggleMega}
              onMouseEnter={handleServicesMouseEnter}
              onMouseLeave={handleServicesMouseLeave}
              onFocus={handleServicesMouseEnter}
              aria-expanded={isMegaOpen}
              aria-controls="services-menu"
              className={`relative z-10 flex-shrink-0 flex items-center gap-1 px-3.5 py-1.5 rounded-full font-sans text-[13.5px] font-medium whitespace-nowrap tracking-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] transition-colors duration-150 cursor-pointer select-none group ${
                isMegaOpen
                  ? "text-cyan-400 font-bold drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <span className="whitespace-nowrap">Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 flex-shrink-0 ${
                  isMegaOpen
                    ? "rotate-180 text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.6)]"
                    : "text-slate-400 group-hover:text-slate-200"
                }`}
                aria-hidden="true"
              />
            </button>

            {/* 3. AI Automation (Featured Pill Highlight as in Reference Image 2) */}
            <Link
              href="/#capability-ai"
              onMouseEnter={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              className="relative z-10 flex-shrink-0 inline-flex items-center px-3.5 py-1 rounded-full bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-sans text-[13px] font-semibold tracking-wide whitespace-nowrap shadow-[0_0_15px_rgba(37,99,235,0.45)] hover:shadow-[0_0_22px_rgba(37,99,235,0.65)] transition-[transform,box-shadow,background-color] duration-200 ease-out select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b]"
            >
              <span className="whitespace-nowrap">AI Automation</span>
            </Link>

            {/* 4. Success Story */}
            <Link
              href="/#achievements"
              onMouseEnter={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              className="relative z-10 flex-shrink-0 px-3.5 py-1.5 rounded-full font-sans text-[13.5px] font-medium whitespace-nowrap tracking-normal text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] transition-colors duration-150 select-none"
            >
              <span className="whitespace-nowrap">Success Story</span>
            </Link>

            {/* 5. Sales Enquiry */}
            <button
              type="button"
              onClick={(e) => openEnquiry("Sales Enquiry", e.currentTarget)}
              onMouseEnter={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              className="relative z-10 flex-shrink-0 px-3.5 py-1.5 rounded-full font-sans text-[13.5px] font-medium whitespace-nowrap tracking-normal text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] transition-colors duration-150 cursor-pointer select-none"
            >
              <span className="whitespace-nowrap">Sales Enquiry</span>
            </button>

            {/* 6. Technology Partners */}
            <Link
              href="/#credentials"
              onMouseEnter={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              className="relative z-10 flex-shrink-0 px-3.5 py-1.5 rounded-full font-sans text-[13.5px] font-medium whitespace-nowrap tracking-normal text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] transition-colors duration-150 select-none"
            >
              <span className="whitespace-nowrap">Technology Partners</span>
            </Link>

            {/* 7. Contact */}
            <Link
              href="/#experience"
              onMouseEnter={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              className="relative z-10 flex-shrink-0 px-3.5 py-1.5 rounded-full font-sans text-[13.5px] font-medium whitespace-nowrap tracking-normal text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] transition-colors duration-150 select-none"
            >
              <span className="whitespace-nowrap">Contact</span>
            </Link>
          </nav>

          {/* Right: Signature Business Profile CTA Button (from Image 2) */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={(e) => openEnquiry("Business Profile Request", e.currentTarget)}
              aria-label="Request Net Bangla enterprise business profile"
              className="hidden sm:inline-flex group relative items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-full overflow-hidden text-white font-sans text-[13.5px] font-bold tracking-wide whitespace-nowrap bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 hover:from-blue-500 hover:to-blue-600 border border-blue-400/40 shadow-[0_4px_18px_rgba(37,99,235,0.45),inset_0_1px_1px_rgba(255,255,255,0.6)] hover:shadow-[0_6px_25px_rgba(37,99,235,0.65),inset_0_1px_2px_rgba(255,255,255,0.8)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] transition-[transform,box-shadow,background-color] duration-200 cursor-pointer flex-shrink-0 select-none"
            >
              {/* Slanted Internal Crystalline Sheen Sweep */}
              <div
                className="absolute inset-0 -translate-x-full group-hover:translate-x-[250%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 pointer-events-none"
                aria-hidden="true"
              />
              <FileText className="w-3.5 h-3.5 text-blue-100 flex-shrink-0" />
              <span className="relative z-10 font-bold whitespace-nowrap">Business Profile</span>
              <ArrowRight
                className="w-3.5 h-3.5 text-blue-100 group-hover:translate-x-1 transition-transform duration-200 relative z-10 flex-shrink-0"
                aria-hidden="true"
              />
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={toggleMobile}
              aria-expanded={isMobileOpen}
              aria-label="Toggle navigation menu"
              className="xl:hidden p-2 rounded-full text-slate-200 hover:text-white bg-slate-950/60 hover:bg-slate-900 border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] transition-colors cursor-pointer flex-shrink-0"
            >
              {isMobileOpen ? (
                <X className="w-5 h-5 text-white" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 text-white" aria-hidden="true" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Services Mega Menu HUD Panel (Exact 5 columns from Image 3) */}
      <ServicesMegaMenu
        isOpen={isMegaOpen}
        onClose={() => setIsMegaOpen(false)}
        onMouseEnter={handleMegaMenuMouseEnter}
        onMouseLeave={handleMegaMenuMouseLeave}
      />

      {/* Mobile Navigation Drawer */}
      <MobileNavigation
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        pathname={pathname}
      />
    </header>
  );
};
