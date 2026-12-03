"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/content/site";
import { MegaMenu } from "./MegaMenu";

export function Header() {
  const pathname = usePathname();
  const servicesActive = pathname === "/services" || pathname.startsWith("/services/");
  const profileActive = pathname === "/company-business-profile";
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);
  const svcBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const isDesktop = useCallback(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(min-width: 1180px)").matches;
  }, []);

  // Position the sliding indicator
  const placeIndicator = useCallback(
    (targetEl: HTMLElement | null) => {
      if (!indRef.current || !isDesktop()) return;
      if (!targetEl) {
        indRef.current.style.opacity = "0";
        return;
      }
      indRef.current.style.opacity = "1";
      indRef.current.style.left = `${targetEl.offsetLeft}px`;
      indRef.current.style.width = `${targetEl.offsetWidth}px`;
    },
    [isDesktop]
  );

  const openMega = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsMegaOpen(true);
    if (svcBtnRef.current) {
      placeIndicator(svcBtnRef.current);
    }
  }, [placeIndicator]);

  const closeMega = useCallback(() => {
    setIsMegaOpen(false);
    placeIndicator(null);
  }, [placeIndicator]);

  // Handle hover on header / links
  const handleMouseEnterHeader = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleMouseLeaveHeader = () => {
    if (!isDesktop()) return;
    closeTimeoutRef.current = setTimeout(() => {
      closeMega();
    }, 220);
  };

  const handleLinkMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (!isDesktop()) return;
    placeIndicator(e.currentTarget);
    if (e.currentTarget !== svcBtnRef.current) {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = setTimeout(() => {
        setIsMegaOpen(false);
      }, 120);
    }
  };

  const handleLinksMouseLeave = () => {
    if (!isDesktop()) return;
    if (isMegaOpen && svcBtnRef.current) {
      placeIndicator(svcBtnRef.current);
    } else {
      placeIndicator(null);
    }
  };

  // Close on Escape or click outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMegaOpen) {
        closeMega();
        svcBtnRef.current?.focus();
      } else if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        headerRef.current?.querySelector<HTMLButtonElement>("#burger")?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        closeMega();
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClickOutside);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, [closeMega, isMegaOpen, isMobileMenuOpen]);

  return (
    <>
      {/* Scrim backdrop */}
      <div
        className={`scrim ${isMegaOpen ? "on" : ""}`}
        onClick={closeMega}
        aria-hidden="true"
      />

      <header
        ref={headerRef}
        id="hd"
        onMouseEnter={handleMouseEnterHeader}
        onMouseLeave={handleMouseLeaveHeader}
      >
        <nav className="bar" aria-label="Main Navigation">
          {/* Logo */}
          <Link href="/" className="logo display" aria-label="Net Bangla home">
            <svg
              width="36"
              height="36"
              viewBox="0 0 40 40"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="6" stroke="#4d6bff" strokeWidth="4" />
              <path
                d="M8 20a12 12 0 0 1 12-12"
                stroke="#2ee6c5"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M32 20a12 12 0 0 1-12 12"
                stroke="#4d6bff"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.6"
              />
            </svg>
            Net <b>Bangla</b>
          </Link>

          {/* Hamburger button (mobile) */}
          <button
            className="burger"
            id="burger"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-controls="links"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          {/* Desktop & Mobile Links */}
          <div
            ref={linksRef}
            className={`links ${isMobileMenuOpen ? "show" : ""}`}
            id="links"
            onMouseLeave={handleLinksMouseLeave}
          >
            {/* Sliding highlight indicator (Desktop only) */}
            <span ref={indRef} className="ind" id="ind" aria-hidden="true" />

            <Link
              href="/about"
              aria-current={pathname === "/about" ? "page" : undefined}
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>

            <button
              ref={svcBtnRef}
              id="svcBtn"
              type="button"
              aria-expanded={isMegaOpen}
              aria-controls={isMobileMenuOpen ? (isMegaOpen ? "mega-mobile" : undefined) : "mega"}
              aria-current={servicesActive ? (pathname === "/services" ? "page" : "location") : undefined}
              onMouseEnter={() => {
                if (isDesktop()) openMega();
              }}
              onClick={() => {
                if (isMegaOpen) closeMega();
                else openMega();
              }}
            >
              Services{" "}
              <svg
                className="chev"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {/* In mobile view, render MegaMenu accordion right below services */}
            {isMobileMenuOpen && (
              <MegaMenu
                isOpen={isMegaOpen}
                onClose={() => {
                  setIsMegaOpen(false);
                  setIsMobileMenuOpen(false);
                }}
                isMobile={true}
              />
            )}

            <Link
              href="/ai-automation"
              aria-current={pathname === "/ai-automation" ? "page" : undefined}
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              AI Automation
            </Link>

            <Link
              href="/success-stories"
              aria-current={pathname === "/success-stories" ? "page" : undefined}
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Success Story
            </Link>

            <Link
              href="/#testimonials"
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Testimonials
            </Link>

            <Link
              href="/sales-enquiry"
              aria-current={pathname === "/sales-enquiry" ? "page" : undefined}
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sales Enquiry
            </Link>

            <Link
              href="/technology-partners"
              aria-current={pathname === "/technology-partners" ? "page" : undefined}
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Technology Partners
            </Link>

            <Link
              href="/our-certification"
              aria-current={pathname === "/our-certification" ? "page" : undefined}
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Credentials
            </Link>

            <Link
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>

            <Link
              href="/company-business-profile"
              className="mobile-profile"
              aria-current={profileActive ? "page" : undefined}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {siteConfig.header.cta.label}
            </Link>
          </div>

          {/* Business Profile CTA */}
          <Link
            href="/company-business-profile"
            className="cta profile-nav"
            aria-current={profileActive ? "page" : undefined}
          >
            <span className="cta-sweep" aria-hidden="true" />
            {siteConfig.header.cta.label}
          </Link>
        </nav>

        {/* Desktop Mega Menu */}
        <MegaMenu
          isOpen={isMegaOpen}
          onClose={closeMega}
          isMobile={false}
        />
      </header>
    </>
  );
}
