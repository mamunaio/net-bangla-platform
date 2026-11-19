"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight, FileText } from "lucide-react";
import gsap from "gsap";
import { useEnquiry } from "@/context/EnquiryContext";

import { ServicesMegaMenu } from "./ServicesMegaMenu";
import { MobileNavigation } from "./MobileNavigation";

/* =========================================================================
   Magnetic Business Profile CTA
   - Outer button has fixed clickable bounds and stationary focus ring
   - Separate inner visual layers:
     * Background movement: max 4px
     * Label movement: max 1px
     * Arrow tile movement: max 6px
   - Uses GSAP quickTo setters
   - Restrained spring-like return on pointer leave without excessive bounce
   - Disabled on touch / reduced-motion
   ========================================================================= */
interface MagneticCTAProps {
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

const MagneticBusinessProfileBtn: React.FC<MagneticCTAProps> = ({
  onClick,
  className,
}) => {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const bgRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  const settersRef = useRef<{
    bgX?: gsap.QuickToFunc;
    bgY?: gsap.QuickToFunc;
    labelX?: gsap.QuickToFunc;
    labelY?: gsap.QuickToFunc;
    arrowX?: gsap.QuickToFunc;
    arrowY?: gsap.QuickToFunc;
  }>({});

  useEffect(() => {
    const isPointerFine =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isPointerFine || prefersReducedMotion) return;

    if (bgRef.current && labelRef.current && arrowRef.current) {
      settersRef.current = {
        bgX: gsap.quickTo(bgRef.current, "x", { duration: 0.28, ease: "power2.out" }),
        bgY: gsap.quickTo(bgRef.current, "y", { duration: 0.28, ease: "power2.out" }),
        labelX: gsap.quickTo(labelRef.current, "x", { duration: 0.28, ease: "power2.out" }),
        labelY: gsap.quickTo(labelRef.current, "y", { duration: 0.28, ease: "power2.out" }),
        arrowX: gsap.quickTo(arrowRef.current, "x", { duration: 0.28, ease: "power2.out" }),
        arrowY: gsap.quickTo(arrowRef.current, "y", { duration: 0.28, ease: "power2.out" }),
      };
    }

    return () => {
      settersRef.current = {};
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const s = settersRef.current;
    if (!s.bgX || !btnRef.current) return;

    const rect = btnRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    // Background: max 4px
    s.bgX(relX * 8);
    s.bgY?.(relY * 8);

    // Label: max 1px
    s.labelX?.(relX * 2);
    s.labelY?.(relY * 2);

    // Arrow tile: max 6px
    s.arrowX?.(relX * 12);
    s.arrowY?.(relY * 12);
  };

  const handlePointerLeave = () => {
    const elements = [bgRef.current, labelRef.current, arrowRef.current].filter(Boolean);
    if (elements.length > 0) {
      gsap.to(elements, {
        x: 0,
        y: 0,
        duration: 0.45,
        ease: "elastic.out(1, 0.75)",
        overwrite: "auto",
      });
    }
  };

  return (
    <a
      ref={btnRef}
      href="/home/Net-Bangla-Business-Profile-2025.pdf"
      download="Net-Bangla-Business-Profile-2025.pdf"
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Download Net Bangla Limited Official Business Profile 2025 (PDF)"
      className={`group relative h-[46px] min-h-[44px] px-4 rounded-[10px] overflow-hidden select-none cursor-pointer border border-blue-400/30 text-white font-sans text-[13.5px] font-semibold tracking-normal inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] active:scale-[0.98] transition-transform duration-100 ${className || ""}`}
    >
      {/* 1. Background layer: solid brand-blue with subtle depth (moves max 4px) */}
      <span
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[6px] bg-blue-600 rounded-[12px] group-hover:bg-blue-500 transition-colors duration-200 shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)]"
      />

      {/* 2. Label & Icon layer (moves max 1px) */}
      <span
        ref={labelRef}
        className="pointer-events-none relative z-10 flex items-center gap-2 will-change-transform"
      >
        <FileText className="w-4 h-4 text-blue-100 flex-shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">Business Profile</span>
      </span>

      {/* 3. Separate Arrow Tile layer (moves max 6px) */}
      <span
        ref={arrowRef}
        aria-hidden="true"
        className="pointer-events-none relative z-10 w-7 h-7 rounded-[7px] bg-blue-700/70 group-hover:bg-blue-700/90 border border-blue-400/25 flex items-center justify-center text-blue-100 group-hover:text-white transition-colors duration-200 flex-shrink-0 will-change-transform shadow-[0_1px_3px_rgba(0,0,0,0.2)]"
      >
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
      </span>
    </a>
  );
};

/* =========================================================================
   Primary Floating Header Component
   ========================================================================= */
export const Header: React.FC = () => {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [openedByClick, setOpenedByClick] = useState(false);
  const openedByClickRef = useRef(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const headerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const navHighlightRef = useRef<HTMLDivElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement>(null);
  const mobileToggleBtnRef = useRef<HTMLButtonElement>(null);
  const lightBlobRef = useRef<HTMLDivElement>(null);
  const megaTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // GSAP quickTo refs for shared navigation highlight
  const highlightXTo = useRef<gsap.QuickToFunc | null>(null);
  const highlightWidthTo = useRef<gsap.QuickToFunc | null>(null);
  const highlightOpacityTo = useRef<gsap.QuickToFunc | null>(null);

  // GSAP quickTo refs for faint pointer-following header light
  const lightXTo = useRef<gsap.QuickToFunc | null>(null);
  const lightYTo = useRef<gsap.QuickToFunc | null>(null);

  // Clear hover timeout on unmount
  useEffect(() => {
    return () => {
      if (megaTimeoutRef.current) {
        clearTimeout(megaTimeoutRef.current);
      }
    };
  }, []);

  // Passive scroll listener for subtle surface changes without layout shifts
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section tracking on homepage for elegant cyan underline indicator
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sectionIds = ["ai-automation", "operations", "governance", "contact"];
    const handleScrollOrHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && sectionIds.includes(hash)) {
        setActiveSection(hash);
        return;
      }

      const scrollY = window.scrollY + 140;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(id);
            return;
          }
        }
      }
      setActiveSection("");
    };

    window.addEventListener("scroll", handleScrollOrHash, { passive: true });
    window.addEventListener("hashchange", handleScrollOrHash);
    handleScrollOrHash();

    return () => {
      window.removeEventListener("scroll", handleScrollOrHash);
      window.removeEventListener("hashchange", handleScrollOrHash);
    };
  }, [pathname]);

  // Outside click dismissal for mega menu & mobile drawer
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const megaMenu = document.getElementById("services-menu");
      const mobileNav = document.getElementById("mobile-navigation");

      if (
        headerRef.current &&
        !headerRef.current.contains(target) &&
        (!megaMenu || !megaMenu.contains(target)) &&
        (!mobileNav || !mobileNav.contains(target))
      ) {
        setIsMegaOpen(false);
        openedByClickRef.current = false;
        setOpenedByClick(false);
        setIsMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus on Escape key & restore focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isMegaOpen) {
          setIsMegaOpen(false);
          openedByClickRef.current = false;
          setOpenedByClick(false);
          servicesBtnRef.current?.focus();
        }
        if (isMobileOpen) {
          setIsMobileOpen(false);
          mobileToggleBtnRef.current?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMegaOpen, isMobileOpen]);

  // Close menus on route change
  const prevPathnameRef = useRef(pathname);
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setIsMegaOpen(false);
      openedByClickRef.current = false;
      setOpenedByClick(false);
      setIsMobileOpen(false);
    }
  }, [pathname]);

  // Initialize GSAP quickTo setters for Shared Nav Highlight & Pointer Light
  useEffect(() => {
    const isPointerFine =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (navHighlightRef.current) {
      highlightXTo.current = gsap.quickTo(navHighlightRef.current, "x", {
        duration: prefersReducedMotion ? 0 : 0.26,
        ease: "power2.out",
      });
      highlightWidthTo.current = gsap.quickTo(navHighlightRef.current, "width", {
        duration: prefersReducedMotion ? 0 : 0.26,
        ease: "power2.out",
      });
      highlightOpacityTo.current = gsap.quickTo(navHighlightRef.current, "opacity", {
        duration: prefersReducedMotion ? 0 : 0.2,
        ease: "power2.out",
      });
    }

    if (isPointerFine && !prefersReducedMotion && lightBlobRef.current) {
      lightXTo.current = gsap.quickTo(lightBlobRef.current, "x", {
        duration: 0.35,
        ease: "power2.out",
      });
      lightYTo.current = gsap.quickTo(lightBlobRef.current, "y", {
        duration: 0.35,
        ease: "power2.out",
      });
    }

    return () => {
      highlightXTo.current = null;
      highlightWidthTo.current = null;
      highlightOpacityTo.current = null;
      lightXTo.current = null;
      lightYTo.current = null;
    };
  }, []);

  // Shared Nav Highlight: Return to active route or fade out
  const returnHighlightToActive = useCallback(() => {
    if (!navRef.current || !highlightXTo.current) return;
    const activeEl = navRef.current.querySelector<HTMLElement>('[data-active="true"]');
    if (activeEl) {
      const linkRect = activeEl.getBoundingClientRect();
      const navRect = navRef.current.getBoundingClientRect();
      const baseLeft = linkRect.left - navRect.left;
      const width = linkRect.width;

      highlightXTo.current(baseLeft);
      highlightWidthTo.current?.(width);
      highlightOpacityTo.current?.(0.45);
    } else {
      highlightOpacityTo.current?.(0);
    }
  }, []);

  // Recalculate measurements on resize / font load
  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const handleResize = () => {
      returnHighlightToActive();
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(navEl);
    window.addEventListener("resize", handleResize);

    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(handleResize);
    }

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [returnHighlightToActive]);

  // Pointer light handlers
  const handleHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!lightXTo.current || !headerRef.current) return;
    const rect = headerRef.current.getBoundingClientRect();
    lightXTo.current(e.clientX - rect.left);
    lightYTo.current?.(e.clientY - rect.top);
    if (lightBlobRef.current) {
      lightBlobRef.current.style.opacity = "1";
    }
  };

  const handleHeaderPointerLeave = () => {
    if (lightBlobRef.current) {
      lightBlobRef.current.style.opacity = "0";
    }
  };

  // Nav item hover & focus handler
  const handleNavTargetEnterOrMove = (
    e: React.PointerEvent<HTMLElement> | React.FocusEvent<HTMLElement> | React.MouseEvent<HTMLElement>
  ) => {
    const target = e.currentTarget;
    if (!target || !navRef.current || !highlightXTo.current) return;

    const linkRect = target.getBoundingClientRect();
    const navRect = navRef.current.getBoundingClientRect();
    const baseLeft = linkRect.left - navRect.left;
    const width = linkRect.width;

    // Pointer-following offset: max 2.5px
    let offset = 0;
    if ("clientX" in e && typeof e.clientX === "number") {
      const relX = (e.clientX - linkRect.left) / linkRect.width - 0.5;
      offset = Math.max(-1, Math.min(1, relX)) * 2.5;
    }

    highlightXTo.current(baseLeft + offset);
    highlightWidthTo.current?.(width);
    highlightOpacityTo.current?.(1);
  };

  const handleNavPointerLeave = () => {
    returnHighlightToActive();
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    if (!openedByClickRef.current) {
      megaTimeoutRef.current = setTimeout(() => {
        setIsMegaOpen(false);
      }, 220);
    }
  };

  // Services dropdown triggers
  const toggleMega = () => {
    // If it was opened by hover, clicking pins it open rather than closing it
    if (isMegaOpen && !openedByClickRef.current) {
      openedByClickRef.current = true;
      setOpenedByClick(true);
      return;
    }

    setIsMegaOpen((prev) => {
      const next = !prev;
      openedByClickRef.current = next;
      setOpenedByClick(next);
      return next;
    });
  };

  const toggleMobile = () => {
    setIsMobileOpen((prev) => !prev);
  };

  const handleServicesMouseEnter = (
    e: React.PointerEvent<HTMLElement> | React.FocusEvent<HTMLElement> | React.MouseEvent<HTMLElement>
  ) => {
    handleNavTargetEnterOrMove(e);
    if (megaTimeoutRef.current) {
      clearTimeout(megaTimeoutRef.current);
      megaTimeoutRef.current = null;
    }
    setIsMegaOpen(true);
  };

  const handleServicesMouseLeave = () => {
    if (openedByClickRef.current) return;
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    megaTimeoutRef.current = setTimeout(() => {
      setIsMegaOpen(false);
    }, 220);
  };

  const handleMegaMenuMouseEnter = () => {
    if (megaTimeoutRef.current) {
      clearTimeout(megaTimeoutRef.current);
      megaTimeoutRef.current = null;
    }
    setIsMegaOpen(true);
  };

  const handleMegaMenuMouseLeave = () => {
    if (openedByClickRef.current) return;
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    megaTimeoutRef.current = setTimeout(() => {
      setIsMegaOpen(false);
    }, 220);
  };

  const handleOtherNavHover = (
    e?: React.PointerEvent<HTMLElement> | React.FocusEvent<HTMLElement> | React.MouseEvent<HTMLElement>
  ) => {
    if (e) handleNavTargetEnterOrMove(e);
    if (megaTimeoutRef.current) {
      clearTimeout(megaTimeoutRef.current);
      megaTimeoutRef.current = null;
    }
    setIsMegaOpen(false);
    openedByClickRef.current = false;
    setOpenedByClick(false);
  };

  const handleNavClick = (sectionId?: string) => {
    if (sectionId) {
      setActiveSection(sectionId);
    }
    setIsMegaOpen(false);
    openedByClickRef.current = false;
    setOpenedByClick(false);
  };

  // Nav active states
  const isAboutActive = pathname === "/about";
  const isServicesActive = isMegaOpen;
  const isAiActive = pathname === "/" && activeSection === "ai-automation";
  const isSuccessActive = pathname === "/" && activeSection === "operations";
  const isTechPartnersActive = pathname === "/" && activeSection === "governance";
  const isContactActive = pathname === "/" && activeSection === "contact";

  return (
    <header className="sticky top-0 z-50 w-full pt-3 pb-3 px-3 sm:px-6 lg:px-8 pointer-events-none">
      {/* 
        Refined Floating Header Chassis:
        - One floating translucent deep-navy surface
        - Subtle backdrop blur with sufficient opacity for readability
        - Fine low-contrast border and restrained shadow
        - Approximately 16–20px corner radius (rounded-[18px])
        - Approximately 76–84px desktop height (h-[78px] sm:h-[82px])
        - Zero layout shifts on scroll
      */}
      <div
        ref={headerRef}
        onPointerMove={handleHeaderPointerMove}
        onPointerLeave={handleHeaderPointerLeave}
        className={`pointer-events-auto mx-auto w-full max-w-[1380px] rounded-[18px] border transition-[background-color,border-color,box-shadow] duration-200 relative ${
          isScrolled
            ? "bg-[#06152b]/96 backdrop-blur-md border-slate-700/70 shadow-[0_12px_36px_rgba(0,0,0,0.5)]"
            : "bg-[#06152b]/88 backdrop-blur-md border-slate-700/50 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
        }`}
      >
        {/* 
          Pointer-following faint radial header light:
          Clipped to header 18px rounded radius, behind all content
        */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[18px] overflow-hidden z-0"
          aria-hidden="true"
        >
          <div
            ref={lightBlobRef}
            className="w-[340px] h-[340px] rounded-full -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(6,182,212,0.12)_0%,rgba(139,92,246,0.06)_40%,transparent_70%)] blur-2xl opacity-0 transition-opacity duration-300 will-change-transform"
          />
        </div>

        {/* Inner header bar content: 76–84px desktop height */}
        <div className="flex items-center justify-between h-[72px] sm:h-[78px] lg:h-[82px] px-5 sm:px-7 relative z-10 gap-4">
          
          {/* Left: Original Prominent Logo (150-165px wide on desktop, aspect ratio preserved, no CSS recolouring) */}
          <Link
            href="/"
            onClick={() => handleNavClick()}
            className="flex-shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] rounded-lg p-1 transition-opacity duration-150 hover:opacity-90"
            aria-label="Net Bangla Limited home"
          >
            <div className="relative w-[150px] sm:w-[165px] h-[38px] sm:h-[42px] flex items-center flex-shrink-0">
              <Image
                src="/brand/net-bangla-logo-white.svg"
                alt="Net Bangla Limited"
                fill
                priority
                sizes="(max-width: 640px) 150px, 165px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* 
            Center: Desktop Navigation
            - One softly tinted highlight layer behind links (pointer-events: none)
            - 44px minimum interactive targets
            - Balanced spacing
            - Restrained cyan underline for active routes
            - AI Automation styled uniformly as nav link (no permanent blue pill)
            - Hidden below xl (1280px) to prevent collisions on tablet/intermediate widths
          */}
          <nav
            ref={navRef}
            aria-label="Main navigation"
            onPointerLeave={handleNavPointerLeave}
            className="hidden xl:flex items-center gap-1 relative z-10 flex-shrink-0"
          >
            {/* Shared Navigation Highlight Pill (smooth GSAP motion 220-300ms, pointer-events-none) */}
            <div
              ref={navHighlightRef}
              className="pointer-events-none absolute h-[40px] rounded-[10px] bg-white/[0.06] border border-white/[0.08] shadow-[0_2px_8px_rgba(0,0,0,0.25)] opacity-0 z-0 will-change-transform"
              style={{ top: "50%", transform: "translateY(-50%)" }}
              aria-hidden="true"
            />

            {/* 1. About */}
            <Link
              href="/about"
              data-active={isAboutActive}
              onPointerMove={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              onBlur={returnHighlightToActive}
              className={`relative h-11 min-h-[44px] flex items-center px-3.5 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150 select-none rounded-lg z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] ${
                isAboutActive
                  ? "text-white font-semibold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <span>About</span>
              {isAboutActive && (
                <span
                  className="absolute bottom-1 left-3 right-3 h-[2px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)] pointer-events-none"
                  aria-hidden="true"
                />
              )}
            </Link>

            {/* 2. Services Dropdown Trigger */}
            <button
              ref={servicesBtnRef}
              type="button"
              data-active={isServicesActive}
              onClick={toggleMega}
              onPointerMove={handleServicesMouseEnter}
              onMouseLeave={handleServicesMouseLeave}
              onFocus={handleServicesMouseEnter}
              onBlur={returnHighlightToActive}
              aria-expanded={isMegaOpen}
              aria-haspopup="true"
              aria-controls="services-menu"
              className={`relative h-11 min-h-[44px] flex items-center gap-1.5 px-3.5 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer select-none rounded-lg z-10 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] ${
                isServicesActive
                  ? "text-white font-semibold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 flex-shrink-0 ${
                  isMegaOpen
                    ? "rotate-180 text-cyan-400"
                    : "text-slate-400 group-hover:text-slate-200"
                }`}
                aria-hidden="true"
              />
              {isServicesActive && (
                <span
                  className="absolute bottom-1 left-3 right-3 h-[2px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)] pointer-events-none"
                  aria-hidden="true"
                />
              )}
            </button>

            {/* 3. AI Automation */}
            <Link
              href="/#ai-automation"
              data-active={isAiActive}
              onClick={() => handleNavClick("ai-automation")}
              onPointerMove={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              onBlur={returnHighlightToActive}
              className={`relative h-11 min-h-[44px] flex items-center px-3.5 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150 select-none rounded-lg z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] ${
                isAiActive
                  ? "text-white font-semibold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <span>AI Automation</span>
              {isAiActive && (
                <span
                  className="absolute bottom-1 left-3 right-3 h-[2px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)] pointer-events-none"
                  aria-hidden="true"
                />
              )}
            </Link>

            {/* 4. Success Story */}
            <Link
              href="/#operations"
              data-active={isSuccessActive}
              onClick={() => handleNavClick("operations")}
              onPointerMove={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              onBlur={returnHighlightToActive}
              className={`relative h-11 min-h-[44px] flex items-center px-3.5 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150 select-none rounded-lg z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] ${
                isSuccessActive
                  ? "text-white font-semibold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <span>Success Story</span>
              {isSuccessActive && (
                <span
                  className="absolute bottom-1 left-3 right-3 h-[2px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)] pointer-events-none"
                  aria-hidden="true"
                />
              )}
            </Link>

            {/* 5. Sales Enquiry */}
            <button
              type="button"
              onClick={(e) => {
                handleOtherNavHover(e);
                const contactEl = document.getElementById("contact");
                if (contactEl) {
                  contactEl.scrollIntoView({ behavior: "smooth" });
                  const nameEl = document.getElementById("contact-name");
                  nameEl?.focus({ preventScroll: true });
                } else {
                  openEnquiry("Sales Enquiry", e.currentTarget);
                }
              }}
              onPointerMove={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              onBlur={returnHighlightToActive}
              className="relative h-11 min-h-[44px] flex items-center px-3.5 text-[13.5px] font-medium whitespace-nowrap text-slate-300 hover:text-white transition-colors duration-150 cursor-pointer select-none rounded-lg z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b]"
            >
              <span>Sales Enquiry</span>
            </button>

            {/* 6. Technology Partners */}
            <Link
              href="/#governance"
              data-active={isTechPartnersActive}
              onClick={() => handleNavClick("governance")}
              onPointerMove={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              onBlur={returnHighlightToActive}
              className={`relative h-11 min-h-[44px] flex items-center px-3.5 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150 select-none rounded-lg z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] ${
                isTechPartnersActive
                  ? "text-white font-semibold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <span>Technology Partners</span>
              {isTechPartnersActive && (
                <span
                  className="absolute bottom-1 left-3 right-3 h-[2px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)] pointer-events-none"
                  aria-hidden="true"
                />
              )}
            </Link>

            {/* 7. Contact */}
            <Link
              href="/#contact"
              data-active={isContactActive}
              onClick={() => handleNavClick("contact")}
              onPointerMove={handleOtherNavHover}
              onFocus={handleOtherNavHover}
              onBlur={returnHighlightToActive}
              className={`relative h-11 min-h-[44px] flex items-center px-3.5 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-150 select-none rounded-lg z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] ${
                isContactActive
                  ? "text-white font-semibold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <span>Contact</span>
              {isContactActive && (
                <span
                  className="absolute bottom-1 left-3 right-3 h-[2px] bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)] pointer-events-none"
                  aria-hidden="true"
                />
              )}
            </Link>
          </nav>

          {/* Right: Magnetic Business Profile CTA & Mobile Toggle */}
          <div className="flex items-center gap-3.5 flex-shrink-0 z-10">
            {/* Magnetic Business Profile CTA (Visible on tablet & desktop) */}
            <MagneticBusinessProfileBtn
              className="hidden sm:inline-flex"
            />

            {/* Mobile/Tablet Menu Toggle Button (44px hit target, switches before collisions occur) */}
            <button
              ref={mobileToggleBtnRef}
              type="button"
              onClick={toggleMobile}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation"
              aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="xl:hidden w-11 h-11 rounded-[10px] flex items-center justify-center text-slate-200 hover:text-white bg-slate-900/70 hover:bg-slate-800/80 border border-slate-700/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] transition-colors cursor-pointer flex-shrink-0"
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

      {/* Services Mega Menu Dropdown */}
      <ServicesMegaMenu
        isOpen={isMegaOpen}
        onClose={() => {
          setIsMegaOpen(false);
          setOpenedByClick(false);
        }}
        onMouseEnter={handleMegaMenuMouseEnter}
        onMouseLeave={handleMegaMenuMouseLeave}
      />

      {/* Mobile/Tablet Navigation Drawer */}
      <MobileNavigation
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        pathname={pathname}
        triggerRef={mobileToggleBtnRef}
      />
    </header>
  );
};
