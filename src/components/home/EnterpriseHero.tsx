"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight, Award, FileText } from "lucide-react";
import gsap from "gsap";
import { useEnquiry } from "@/context/EnquiryContext";

export const EnterpriseHero: React.FC = () => {
  const { openEnquiry } = useEnquiry();
  const heroRef = useRef<HTMLElement>(null);

  // Smooth pointer-following spotlight for CTA buttons
  const handleButtonPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  // Smooth cinematic entrance animation using GSAP
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Cinematic Background Image gentle focus
      tl.fromTo(
        ".hero-bg-media",
        { scale: 1.04, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.1, ease: "power2.out" }
      );

      // 2. Editorial Headline Reveal
      tl.fromTo(
        ".hero-headline",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      );

      // 3. Subtitle Reveal
      tl.fromTo(
        ".hero-subtitle",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        "-=0.4"
      );

      // 4. Action CTAs Reveal
      tl.fromTo(
        ".hero-actions",
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        "-=0.3"
      );

      // 5. Membership Badge Reveal
      tl.fromTo(
        ".hero-proof",
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5 },
        "-=0.3"
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="w-full px-3 sm:px-6 lg:px-8 pt-4 sm:pt-5 lg:pt-6 bg-[#faf9f5]"
      aria-label="Net Bangla Enterprise Hero"
    >
      {/* 
        Contained Hero Composition:
        - Shares the navbar's outer max-width token (max-w-[1380px])
        - Left & right edges align with the navbar with identical outer gutters
        - Hero corner radius: 24-28px desktop, 16px mobile
        - Overflow hidden clips photography and gradient lighting
        - Balanced ~620-680px desktop height, content-driven on mobile
      */}
      <div className="relative mx-auto w-full max-w-[1380px] rounded-[16px] sm:rounded-[24px] lg:rounded-[28px] overflow-hidden bg-[#020b18] border border-slate-800/80 shadow-[0_20px_50px_rgba(2,11,24,0.35)] py-14 sm:py-18 lg:py-20 px-5 sm:px-8 lg:px-12 flex flex-col items-center justify-center min-h-[540px] sm:min-h-[580px] lg:min-h-[620px]">
        
        {/* 1. Cinematic Corporate Partnership Visual with Optimized Alignment */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {/* Background image adjusted for contained card geometry (avoids awkward face cropping) */}
          <div className="hero-bg-media absolute inset-0 will-change-transform">
            <Image
              src="/hero/corporate-handshake.jpg"
              alt="Net Bangla executive strategic outsourcing partnership"
              fill
              priority
              quality={90}
              sizes="(max-width: 1440px) 100vw, 1380px"
              className="object-cover object-[center_28%] filter brightness-[0.38] contrast-[1.12]"
            />
          </div>

          {/* Deep Navy Gradient Overlays ensuring crisp contrast over photograph */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#020b18] via-[#020b18]/75 to-[#020b18]/85" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_35%,rgba(6,182,212,0.15),transparent_75%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_90%,rgba(37,99,235,0.12),transparent_70%)]" />

          {/* Subtle Architectural Dot Matrix Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
        </div>

        {/* 2. Content Stack */}
        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
          
          {/* Monumental Headline: constrained to 800-840px with deliberate responsive break */}
          <h1 className="hero-headline font-sans text-3xl sm:text-5xl lg:text-[58px] xl:text-[62px] font-extrabold text-white tracking-[-0.03em] leading-[1.12] sm:leading-[1.08] max-w-[840px] mx-auto mb-5 sm:mb-6 text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
            Empowering Businesses with{" "}
            <span className="text-cyan-400 drop-shadow-[0_0_24px_rgba(34,211,238,0.4)]">
              Expert Outsourcing
            </span>{" "}
            Services
          </h1>

          {/* Editorial Subtitle: constrained to 620-660px with comfortable line height */}
          <p className="hero-subtitle font-sans text-[15px] sm:text-base lg:text-[17px] leading-[1.7] text-slate-200/95 max-w-[660px] mx-auto mb-8 sm:mb-10 font-normal text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            Welcome to Net Bangla Ltd, where innovation meets excellence in BPO services. Transform your business operations with our comprehensive suite of services, tailored to elevate your efficiency and drive success. Discover a strategic partnership that goes beyond outsourcing – it’s about achieving unparalleled excellence together.
          </p>

          {/* 3. Conversion CTAs: Refined 10-12px button radius with polished hover & pointer-following effects */}
          <div className="hero-actions flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto mb-8 sm:mb-9">
            
            {/* Primary CTA: Crisp luminous white button with shimmer beam, cursor spotlight & dedicated arrow tile */}
            <button
              type="button"
              onClick={(e) => openEnquiry("Business operations", e.currentTarget)}
              onPointerMove={handleButtonPointerMove}
              aria-label="Schedule an enterprise consultation meeting with Net Bangla"
              className="w-full sm:w-auto h-[48px] sm:h-[50px] group relative inline-flex items-center justify-center gap-3 px-6 sm:px-7 rounded-[10px] sm:rounded-[12px] bg-white hover:bg-slate-50 active:scale-[0.98] text-slate-950 font-sans text-[14.5px] sm:text-[15px] font-bold tracking-normal border border-white/90 shadow-[0_4px_18px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_36px_rgba(255,255,255,0.32),0_4px_16px_rgba(0,0,0,0.35)] transition-all duration-300 cursor-pointer select-none whitespace-nowrap overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020b18] motion-reduce:transition-none"
            >
              {/* Luminous shimmer beam sweep on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/50 to-transparent motion-reduce:hidden"
              />

              {/* Cursor-following spotlight glow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[radial-gradient(130px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(6,182,212,0.2),transparent_75%)] motion-reduce:hidden"
              />

              {/* Label */}
              <span className="relative z-10 font-bold text-slate-950">
                Schedule a Meeting with Us
              </span>

              {/* Dedicated Arrow Tile with dynamic hover transition */}
              <span
                aria-hidden="true"
                className="relative z-10 w-7 h-7 rounded-[7px] bg-slate-100 group-hover:bg-slate-950 group-hover:text-white border border-slate-200/90 group-hover:border-slate-950 flex items-center justify-center text-slate-900 transition-colors duration-200 flex-shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
              >
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 flex-shrink-0 motion-reduce:transform-none"
                />
              </span>
            </button>

            {/* Secondary CTA: Solid brand blue button with shimmer beam, electric-cyan spotlight & matching arrow tile (direct PDF download) */}
            <a
              href="/documents/Business-Profile_Net-Bangla-Limited_2025_GENERAL.pdf"
              download="Business-Profile_Net-Bangla-Limited_2025_GENERAL.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onPointerMove={handleButtonPointerMove}
              aria-label="Download Net Bangla Limited Official Business Profile 2025 (PDF)"
              className="w-full sm:w-auto h-[48px] sm:h-[50px] group relative inline-flex items-center justify-center gap-3 px-5 sm:px-6 rounded-[10px] sm:rounded-[12px] bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-sans text-[14.5px] sm:text-[15px] font-semibold tracking-normal border border-blue-400/35 hover:border-blue-300/60 shadow-[0_4px_18px_rgba(37,99,235,0.25),inset_0_1px_1px_rgba(255,255,255,0.2)] hover:shadow-[0_12px_36px_rgba(37,99,235,0.5),inset_0_1px_1px_rgba(255,255,255,0.35)] transition-all duration-300 cursor-pointer select-none whitespace-nowrap overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020b18] motion-reduce:transition-none"
            >
              {/* Luminous shimmer beam sweep on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent motion-reduce:hidden"
              />

              {/* Cursor-following electric-cyan spotlight glow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[radial-gradient(130px_circle_at_var(--mouse-x,50%)_var(--mouse-y,50%),rgba(34,211,238,0.35),transparent_75%)] motion-reduce:hidden"
              />

              {/* Icon & Label */}
              <span className="relative z-10 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-100 group-hover:text-white transition-colors flex-shrink-0" aria-hidden="true" />
                <span>Business Profile</span>
              </span>

              {/* Dedicated Arrow Tile with dynamic hover transition */}
              <span
                aria-hidden="true"
                className="relative z-10 w-7 h-7 rounded-[7px] bg-blue-700/80 group-hover:bg-blue-700 border border-blue-400/30 group-hover:border-blue-300/50 flex items-center justify-center text-blue-100 group-hover:text-white transition-all duration-200 flex-shrink-0 shadow-[0_1px_3px_rgba(0,0,0,0.2)]"
              >
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 flex-shrink-0 motion-reduce:transform-none"
                />
              </span>
            </a>
          </div>

          {/* 4. Verified Institutional Membership Badge (Substantiated claims only) */}
          <div className="hero-proof inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-[10px] bg-slate-950/60 border border-slate-700/60 backdrop-blur-md text-xs sm:text-[12.5px] text-slate-300">
            <Award className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" aria-hidden="true" />
            <span className="font-semibold text-slate-200">
              Member: BASIS &amp; BACCO
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-slate-300 hidden sm:inline">
              Business Process Outsourcing &amp; Technology Solutions
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};
