"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Phone, ArrowRight } from "lucide-react";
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

  // Passive scroll listener for subtle header elevation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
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
    }, 180);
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
    }, 180);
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
    }, 180);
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
    <header className="sticky top-0 z-40 w-full pt-2 sm:pt-4 px-3 sm:px-6 lg:px-8 pointer-events-none transition-[padding] duration-200 relative">
      <div
        ref={headerRef}
        onMouseLeave={handleNavMouseLeave}
        onBlur={handleFocusOut}
        className={`pointer-events-auto max-w-[1300px] mx-auto rounded-2xl sm:rounded-full bg-white/95 backdrop-blur-2xl border border-slate-200/90 transition-[box-shadow,border-color,background-color] duration-200 relative overflow-hidden px-3 sm:px-6 ${
          isScrolled
            ? "shadow-[0_16px_45px_rgba(0,0,0,0.12)] border-slate-300/90 bg-white"
            : "shadow-[0_10px_35px_rgba(0,0,0,0.08)]"
        }`}
      >
        <div className="flex items-center justify-between h-[58px] sm:h-[76px]">
          {/* Left: Brand Identity */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 rounded-xl transition-transform duration-200 hover:scale-[1.02]"
            aria-label="Net Bangla Limited home"
          >
            <div className="relative w-[132px] sm:w-[164px] h-[34px] sm:h-[42px] flex items-center">
              <Image
                src="/brand/net-bangla-logo.png"
                alt="Net Bangla Limited"
                fill
                priority
                sizes="(max-width: 640px) 132px, 164px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Center: Executive Navigation (Desktop) */}
          <nav
            ref={navContainerRef}
            aria-label="Main navigation"
            onMouseLeave={() => setHoveredNav((prev) => ({ ...prev, opacity: 0 }))}
            className="hidden md:flex items-center gap-1 p-1 rounded-full bg-slate-100/90 border border-slate-200/80 relative shadow-inner"
          >
            {/* Smooth Gliding Capsule Backdrop */}
            <div
              className="pointer-events-none absolute h-[34px] rounded-full bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-slate-200/90 transition-all duration-200 ease-out -z-10"
              style={{
                left: `${hoveredNav.left}px`,
                width: `${hoveredNav.width}px`,
                opacity: hoveredNav.opacity,
                top: "50%",
                transform: "translateY(-50%)",
              }}
              aria-hidden="true"
            />

            {/* Services Dropdown Trigger with Hover, Focus and Click Support */}
            <button
              ref={servicesBtnRef}
              type="button"
              onClick={toggleMega}
              onMouseEnter={handleServicesMouseEnter}
              onMouseLeave={handleServicesMouseLeave}
              onFocus={handleServicesMouseEnter}
              aria-expanded={isMegaOpen}
              aria-controls="services-menu"
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full font-sans text-[13.5px] font-medium tracking-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-colors cursor-pointer select-none ${
                isMegaOpen
                  ? "text-slate-950 font-semibold"
                  : "text-slate-700 hover:text-slate-950"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isMegaOpen ? "rotate-180 text-cyan-600" : "text-slate-400"
                }`}
                aria-hidden="true"
              />
            </button>

            <Link
              href="/about"
              onMouseEnter={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              className={`px-4 py-1.5 rounded-full font-sans text-[13.5px] font-medium tracking-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-colors select-none ${
                pathname === "/about"
                  ? "text-slate-950 font-semibold"
                  : "text-slate-700 hover:text-slate-950"
              }`}
            >
              About us
            </Link>

            <Link
              href="/#achievements"
              onMouseEnter={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              className="px-4 py-1.5 rounded-full font-sans text-[13.5px] font-medium tracking-normal text-slate-700 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-colors select-none"
            >
              Achievements
            </Link>

            <Link
              href="/#experience"
              onMouseEnter={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              className="px-4 py-1.5 rounded-full font-sans text-[13.5px] font-medium tracking-normal text-slate-700 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-colors select-none"
            >
              Experience
            </Link>
          </nav>

          {/* Right: Operational Status, Direct Phone & Primary CTA */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Live Operational Status Beacon */}
            <div className="hidden xl:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100/90 border border-slate-200/90 shadow-2xs font-sans text-xs text-slate-700">
              <span
                className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]"
                aria-hidden="true"
              />
              <span className="font-semibold text-slate-900">24/7 Operations</span>
            </div>

            <a
              href="tel:+8801970711632"
              className="hidden lg:flex items-center gap-2 font-sans text-[12.5px] font-medium text-slate-700 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-colors px-2.5 py-1.5 rounded-lg hover:bg-slate-100"
              aria-label="Direct telephone line: +880 1970 711632"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-600" aria-hidden="true" />
              <span>+880 1970 711632</span>
            </a>

            <div className="hidden sm:block">
              <button
                type="button"
                onClick={(e) => openEnquiry("Business operations", e.currentTarget)}
                aria-label="Open project enquiry dialog"
                className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 hover:bg-slate-900 active:scale-[0.98] border border-slate-800 hover:border-slate-700 text-white font-sans text-[13.5px] font-medium tracking-wide shadow-[0_4px_14px_rgba(0,0,0,0.25)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-[transform,box-shadow,border-color,background-color] duration-200 cursor-pointer"
              >
                <span className="group-hover:text-cyan-100 transition-colors">Let’s talk</span>
                <ArrowRight
                  className="w-3.5 h-3.5 text-slate-300 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-transform duration-200"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={toggleMobile}
              aria-expanded={isMobileOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 rounded-lg text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-colors cursor-pointer"
            >
              {isMobileOpen ? (
                <X className="w-5 h-5 text-slate-800" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 text-slate-800" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Services Dropdown Panel with Hover Keep-Alive */}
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
