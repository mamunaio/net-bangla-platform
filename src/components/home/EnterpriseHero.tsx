"use client";

import React, { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Globe2,
  Headphones,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

export const EnterpriseHero: React.FC = memo(function EnterpriseHero() {
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id="home"
      className="relative w-full pt-2 sm:pt-3 lg:pt-4 px-3 sm:px-6 lg:px-8"
      aria-label="Net Bangla Enterprise Hero"
    >
      {/* Framed Executive Hero Canvas with Paint Containment for Zero-CLS & High-FPS Compositing */}
      <div className="relative max-w-[1360px] 2xl:max-w-[1440px] mx-auto rounded-[28px] sm:rounded-[40px] lg:rounded-[48px] overflow-hidden bg-[#06152b] min-h-[560px] sm:min-h-[640px] lg:min-h-[700px] flex items-center justify-center pt-10 sm:pt-20 lg:pt-24 pb-14 sm:pb-20 lg:pb-24 px-4 sm:px-8 lg:px-12 border border-slate-700/60 shadow-[0_24px_70px_rgba(6,21,43,0.32),0_4px_16px_rgba(0,0,0,0.1)] contain-paint">
        {/* 1. LCP-Optimized Background Image: Responsive Sizing, WebP Compression & High Fetch Priority */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <Image
            src="/hero/corporate-handshake.jpg"
            alt="Net Bangla executive leadership and enterprise strategic partnership handshake"
            fill
            priority
            quality={80}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, (max-width: 1440px) 100vw, 1440px"
            className="object-cover object-center filter brightness-[0.75] contrast-[1.05]"
          />
        </div>

        {/* 2. Focused Executive Sapphire Overlay (Restrained Contrast without Muddying) */}
        <div
          className="absolute inset-0 z-10 bg-gradient-to-b from-[#06152b]/90 via-[#06152b]/82 to-[#06152b]/95 pointer-events-none"
          aria-hidden="true"
        />

        {/* 3. Main Hero Content Composition */}
        <div className="relative z-20 max-w-5xl mx-auto flex flex-col items-center text-center">
          {/* Confident, Solid H1 Headline (Crisp Solid Brand Typography) */}
          <h1 className="font-sans text-[32px] sm:text-[54px] md:text-[68px] lg:text-[76px] leading-[1.1] sm:leading-[1.08] font-bold text-white tracking-[-0.03em] max-w-4xl mx-auto mb-4 sm:mb-6 text-center text-balance drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">
            Empowering Enterprises with{" "}
            <span className="text-cyan-300">Expert Outsourcing</span>{" "}
            &amp; Technology Services
          </h1>

          {/* Clarified, Authoritative Enterprise Lead Copy */}
          <p className="font-sans text-[15px] sm:text-[18px] md:text-[19.5px] leading-[1.6] sm:leading-[1.7] text-slate-200 max-w-3xl mx-auto mb-8 sm:mb-12 font-normal text-center text-balance">
            Headquartered in Dhaka with 24/7/365 live operations, Net Bangla Limited delivers
            bank-grade contact center infrastructure, IT enabled services, and enterprise process
            outsourcing—backed by BTRC telecom licensing, BASIS governance, and guaranteed 99.8% SLAs.
          </p>

          {/* Primary & Secondary Conversion Actions with GPU-Accelerated Hardware Transitions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5 mb-8 sm:mb-14 w-full sm:w-auto">
            <button
              type="button"
              onClick={(e) => openEnquiry("Business operations", e.currentTarget)}
              aria-label="Schedule an enterprise consultation meeting with Net Bangla"
              className="w-full sm:w-auto h-12 sm:h-14 group relative inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 rounded-full bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-950 font-sans text-[14.5px] sm:text-[15px] font-semibold tracking-wide border border-white/90 hover:border-white shadow-[0_4px_16px_rgba(0,0,0,0.25),0_12px_32px_rgba(0,0,0,0.35)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.3),0_0_30px_rgba(34,211,238,0.4)] hover:scale-[1.02] active:scale-[0.98] transform-gpu select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] transition-[transform,box-shadow,background-color,border-color] duration-200 ease-out cursor-pointer"
            >
              <span>Schedule a Meeting with Us</span>
              <ArrowRight
                className="w-4 h-4 text-cyan-700 group-hover:text-cyan-600 group-hover:translate-x-1 transition-[transform,color] duration-200 ease-out"
                aria-hidden="true"
              />
            </button>

            <Link
              href="/#why-choose-us"
              aria-label="Explore Net Bangla's core enterprise capabilities and bento matrix"
              className="w-full sm:w-auto h-12 sm:h-14 group inline-flex items-center justify-center gap-2 px-6 sm:px-7 rounded-full bg-white/[0.08] hover:bg-white/[0.14] active:bg-white/[0.18] text-white font-sans text-[14.5px] sm:text-[15px] font-medium tracking-wide border border-white/20 hover:border-cyan-300/60 backdrop-blur-xl shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_22px_rgba(0,0,0,0.3)] hover:scale-[1.02] active:scale-[0.98] transform-gpu select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06152b] transition-[transform,box-shadow,border-color,background-color] duration-200 ease-out cursor-pointer"
            >
              <span className="group-hover:text-cyan-200 transition-colors duration-200">Explore Capabilities</span>
              <ArrowRight
                className="w-4 h-4 text-slate-300 group-hover:text-cyan-300 group-hover:translate-x-1 transition-[transform,color] duration-200 ease-out"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* 4. Verified Institutional Proof Dock (Adaptive: 2x2 Grid on Mobile, 4-Across on Tablet & Desktop) */}
          <div className="w-full max-w-sm sm:max-w-xl md:max-w-3xl lg:max-w-none lg:w-auto mx-auto grid grid-cols-2 md:grid-cols-4 lg:flex lg:flex-row items-center justify-center gap-2 sm:gap-2.5 lg:gap-3 p-2 sm:p-2.5 rounded-2xl sm:rounded-3xl lg:rounded-full bg-slate-950/70 backdrop-blur-xl border border-white/15 shadow-[0_12px_35px_rgba(0,0,0,0.45)]">
            <div className="flex items-center gap-2 sm:gap-2.5 px-3 py-2 sm:py-1.5 rounded-xl lg:rounded-full bg-white/[0.05] hover:bg-white/[0.09] transition-colors border border-white/[0.06] lg:border-transparent text-left">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <div className="flex flex-col leading-tight min-w-0">
                <span className="font-semibold text-white text-[11.5px] sm:text-[12.5px] lg:text-[13px] truncate">BTRC Licensed</span>
                <span className="text-slate-300 text-[10px] sm:text-[10.5px] lg:text-[11px] truncate">Telecom &amp; BPO</span>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 px-3 py-2 sm:py-1.5 rounded-xl lg:rounded-full bg-white/[0.05] hover:bg-white/[0.09] transition-colors border border-white/[0.06] lg:border-transparent text-left">
              <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0" aria-hidden="true" />
              <div className="flex flex-col leading-tight min-w-0">
                <span className="font-semibold text-white text-[11.5px] sm:text-[12.5px] lg:text-[13px] truncate">BASIS &amp; BACCO</span>
                <span className="text-slate-300 text-[10px] sm:text-[10.5px] lg:text-[11px] truncate">Apex Member</span>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 px-3 py-2 sm:py-1.5 rounded-xl lg:rounded-full bg-white/[0.05] hover:bg-white/[0.09] transition-colors border border-white/[0.06] lg:border-transparent text-left">
              <Headphones className="w-4 h-4 text-cyan-300 shrink-0" aria-hidden="true" />
              <div className="flex flex-col leading-tight min-w-0">
                <span className="font-semibold text-white text-[11.5px] sm:text-[12.5px] lg:text-[13px] truncate">24/7 Operations</span>
                <span className="text-slate-300 text-[10px] sm:text-[10.5px] lg:text-[11px] truncate">99.8% SLA Guaranteed</span>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 px-3 py-2 sm:py-1.5 rounded-xl lg:rounded-full bg-white/[0.05] hover:bg-white/[0.09] transition-colors border border-white/[0.06] lg:border-transparent text-left">
              <Globe2 className="w-4 h-4 text-violet-300 shrink-0" aria-hidden="true" />
              <div className="flex flex-col leading-tight min-w-0">
                <span className="font-semibold text-white text-[11.5px] sm:text-[12.5px] lg:text-[13px] truncate">15+ Years</span>
                <span className="text-slate-300 text-[10px] sm:text-[10.5px] lg:text-[11px] truncate">352+ Projects</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
