"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { MegaMenu } from "./MegaMenu";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);
  const svcBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const isDesktop = useCallback(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia("(min-width: 961px)").matches;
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
      if (e.key === "Escape") {
        closeMega();
        svcBtnRef.current?.focus();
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
  }, [closeMega]);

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
          <Link href="#home" className="logo display" aria-label="Net Bangla home">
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
            aria-label="Open menu"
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
              href="#about"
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
              aria-controls="mega"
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
              href="#ai"
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              AI Automation <span className="new">New</span>
            </Link>

            <Link
              href="#stories"
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Success Story
            </Link>

            <Link
              href="#sales"
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sales Enquiry
            </Link>

            <Link
              href="#partners"
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Technology Partners
            </Link>

            <Link
              href="#contact"
              onMouseEnter={handleLinkMouseEnter}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
          </div>

          {/* Business Profile CTA */}
          <Button
            variant="cta"
            href="#profile"
            className="cta"
          >
            {siteConfig.header.cta.label}
          </Button>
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
