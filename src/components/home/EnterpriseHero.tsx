"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  CheckCircle2,
  FileText,
} from "lucide-react";
import gsap from "gsap";
import { useEnquiry } from "@/context/EnquiryContext";

export const EnterpriseHero: React.FC = () => {
  const { openEnquiry } = useEnquiry();
  const heroRef = useRef<HTMLElement>(null);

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
        { scale: 1.05, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "power2.out" }
      );

      // 2. Editorial Headline Reveal
      tl.fromTo(
        ".hero-headline",
        { y: 32, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
        "-=0.7"
      );

      // 3. Subtitle Reveal
      tl.fromTo(
        ".hero-subtitle",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        "-=0.5"
      );

      // 4. Action CTAs Reveal
      tl.fromTo(
        ".hero-actions",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        "-=0.4"
      );

      // 5. Sovereign Proof Capsule Reveal
      tl.fromTo(
        ".hero-proof",
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        "-=0.3"
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full overflow-hidden bg-[#020b18] pt-28 sm:pt-36 lg:pt-42 pb-24 sm:pb-32 lg:pb-36 border-b border-slate-800/80"
      aria-label="Net Bangla Enterprise Hero"
    >
      {/* 1. Cinematic Corporate Partnership Visual (Reference Handshake Imagery) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Full-bleed Corporate Handshake Background Image */}
        <div className="hero-bg-media absolute inset-0 will-change-transform">
          <Image
            src="/hero/corporate-handshake.jpg"
            alt="Net Bangla executive strategic outsourcing partnership"
            fill
            priority
            quality={92}
            sizes="100vw"
            className="object-cover object-center filter brightness-[0.44] contrast-[1.14]"
          />
        </div>

        {/* Deep Sapphire, Cyan & Executive Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020b18] via-[#020b18]/70 to-[#020b18]/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_35%,rgba(6,182,212,0.18),transparent_75%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_90%,rgba(37,99,235,0.14),transparent_70%)]" />

        {/* Subtle Architectural Dot Matrix Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:32px_32px] opacity-50" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        {/* 2. Official Monumental Headline (Directly from User Reference) */}
        <h1 className="hero-headline animate-hero-h1 font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[72px] xl:text-[80px] font-extrabold text-white tracking-[-0.03em] leading-[1.08] sm:leading-[1.04] max-w-5xl mx-auto mb-6 sm:mb-8 text-balance drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)]">
          Empowering Businesses with{" "}
          <span className="text-cyan-400 drop-shadow-[0_0_28px_rgba(34,211,238,0.45)]">
            Expert Outsourcing
          </span>{" "}
          Services
        </h1>

        {/* 3. Official Editorial Subtitle (Directly from User Reference) */}
        <p className="hero-subtitle animate-hero-lead font-sans text-base sm:text-lg lg:text-[20px] leading-[1.68] text-slate-200/95 max-w-4xl mx-auto mb-10 sm:mb-12 font-normal text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.8)]">
          Welcome to Net Bangla Ltd, where innovation meets excellence in BPO services. Transform your business operations with our comprehensive suite of services, tailored to elevate your efficiency and drive success. Discover a strategic partnership that goes beyond outsourcing – it’s about achieving unparalleled excellence together.
        </p>

        {/* 4. Dual Conversion Actions with State-of-the-Art Button Glass Effect */}
        <div className="hero-actions animate-hero-actions flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto mb-10 sm:mb-14">
          
          {/* Primary CTA: Luminous Opal Glass Button with Internal Sheen Ray */}
          <button
            type="button"
            onClick={(e) => openEnquiry("Business operations", e.currentTarget)}
            aria-label="Schedule an enterprise consultation meeting with Net Bangla"
            className="w-full sm:w-auto h-14 sm:h-15 group relative inline-flex items-center justify-center gap-3 px-8 sm:px-10 rounded-full bg-gradient-to-r from-white via-slate-100 to-white hover:from-white hover:to-slate-200 active:scale-[0.98] text-slate-950 font-sans text-[15.5px] sm:text-[16px] font-bold tracking-wide overflow-hidden border border-white/80 shadow-[0_4px_18px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,1),0_0_16px_rgba(6,182,212,0.25)] hover:shadow-[0_6px_25px_rgba(6,182,212,0.45),inset_0_1px_2px_rgba(255,255,255,1)] hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020b18] transition-[transform,box-shadow,background-color] duration-300 cursor-pointer whitespace-nowrap"
          >
            {/* Internal Sliding Glass Sheen Ray */}
            <div
              className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[250%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
              aria-hidden="true"
            />
            <span className="relative z-10 font-bold whitespace-nowrap">Schedule a Meeting with Us</span>
            <ArrowRight
              className="relative z-10 w-4.5 h-4.5 text-slate-950 group-hover:translate-x-1 transition-transform duration-200 flex-shrink-0"
              aria-hidden="true"
            />
          </button>

          {/* Secondary CTA: Business Profile Button with Sheen Ray */}
          <button
            type="button"
            onClick={(e) => openEnquiry("Business Profile Request", e.currentTarget)}
            aria-label="Request Net Bangla enterprise business profile"
            className="w-full sm:w-auto h-14 sm:h-15 group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-7 sm:px-9 rounded-full bg-slate-900/80 hover:bg-slate-800/90 active:scale-[0.98] text-white font-sans text-[15px] sm:text-[15.5px] font-semibold tracking-wide border border-white/20 hover:border-cyan-400/60 backdrop-blur-xl shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] hover:shadow-[0_0_25px_rgba(6,182,212,0.25)] hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020b18] transition-[transform,box-shadow,background-color,border-color] duration-300 cursor-pointer whitespace-nowrap"
          >
            {/* Internal Sliding Sheen Ray */}
            <div
              className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-cyan-400/15 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[250%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
              aria-hidden="true"
            />
            <FileText className="relative z-10 w-4 h-4 text-cyan-400 group-hover:text-cyan-300 transition-colors flex-shrink-0" aria-hidden="true" />
            <span className="relative z-10 text-slate-200 group-hover:text-white transition-colors">Business Profile</span>
          </button>
        </div>

        {/* 5. Refined Sovereign Proof & Accreditation Ledger */}
        <div className="hero-proof animate-hero-actions inline-flex flex-wrap items-center justify-center gap-y-2.5 gap-x-4 sm:gap-x-6 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-slate-950/70 hover:bg-slate-950/85 border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl text-xs sm:text-[13px] text-slate-300 shadow-[0_8px_30px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] hover:shadow-[0_12px_36px_rgba(6,182,212,0.15)] hover:-translate-y-0.5 transition-[transform,box-shadow,border-color,background-color] duration-300 cursor-default">
          <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium">
            <ShieldCheck className="w-4 h-4 text-cyan-400 flex-shrink-0" aria-hidden="true" />
            BTRC Licensed Telecom/BPO
          </span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium">
            <Award className="w-4 h-4 text-indigo-400 flex-shrink-0" aria-hidden="true" />
            BASIS &amp; BACCO Accredited
          </span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" aria-hidden="true" />
            15+ Years Track Record (Since 2011)
          </span>
          <span className="text-slate-600 hidden md:inline">•</span>
          <span className="hidden md:inline-flex items-center gap-1.5 text-cyan-300 font-mono font-medium">
            99.8% Contractual SLA
          </span>
        </div>

      </div>
    </section>
  );
};
