"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

interface ClientLogo {
  name: string;
  src: string;
  alt: string;
}

export const ExpertiseBar: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);

  // Official client & ecosystem partner logos (Strictly pure image logos without cluttering text)
  const clientLogos: ClientLogo[] = [
    { name: "BACCO", src: "/clients/BACCO.png", alt: "BACCO Trade Association Member" },
    { name: "BASIS", src: "/clients/basis-transparent.png", alt: "BASIS Trade Member" },
    { name: "CMC Telecom", src: "/clients/cmc-logo.png", alt: "CMC Telecom Global Network Partner" },
    { name: "Infobip", src: "/clients/infobip.webp", alt: "Infobip Omnichannel Platform Partner" },
    { name: "AllGoVision", src: "/clients/allgovision-transparent.png", alt: "AllGoVision Video Analytics AI" },
    { name: "ElitBuzz", src: "/clients/ElitBuzz.webp", alt: "ElitBuzz Digital Communications" },
    { name: "Serimag", src: "/clients/Serimag.webp", alt: "Serimag AI Document Intelligence" },
    { name: "Techshino", src: "/clients/techshino-transparent.png", alt: "Techshino AI Vision" },
    { name: "Absolute Reports", src: "/clients/absolute-reports.webp", alt: "Absolute Reports Market Research" },
  ];

  return (
    <section
      id="partners-strip"
      className="relative z-20 w-full px-3 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-8 sm:pb-12 bg-[#faf9f5]"
      aria-label="Collaborative Ecosystem & Technology Affiliations"
    >
      {/* 60fps GPU-Accelerated Marquee Styles with Reduced Motion & Pause Support */}
      <style>{`
        @keyframes continuousMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          align-items: center;
          gap: 1.25rem;
          animation: continuousMarquee 34s linear infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none !important;
          }
        }
        .marquee-paused {
          animation-play-state: paused !important;
        }
        .marquee-container:hover .marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      {/* Balanced Elevated Partner Container matching navbar & hero geometry */}
      <div className="mx-auto w-full max-w-[1380px] rounded-[16px] sm:rounded-[24px] lg:rounded-[28px] bg-white border border-[#e4e3dd] shadow-[0_18px_50px_rgba(24,24,27,0.06),0_2px_8px_rgba(0,0,0,0.03)] py-5 sm:py-6 px-4 sm:px-8 overflow-hidden relative">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-5 px-1">
          <div className="inline-flex items-center gap-2.5">
            <span
              className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_6px_rgba(6,182,212,0.5)]"
              aria-hidden="true"
            />
            <span className="font-sans text-[12px] sm:text-[12.5px] uppercase tracking-wider font-semibold text-slate-800">
              Collaborative Ecosystem &amp; Technology Affiliations
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-sans text-[11.5px] sm:text-[12px] text-slate-500 font-medium hidden md:block">
              Global Enterprise &amp; Technology Ecosystem
            </span>

            {/* Accessible Play/Pause Toggle Button (WCAG 2.2.2 Pause, Stop, Hide) */}
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Play affiliations carousel" : "Pause affiliations carousel"}
              aria-pressed={isPaused}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200/80 active:bg-slate-200 text-slate-700 text-[11.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-1 cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-3 h-3 text-cyan-600 fill-current" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3 text-slate-600" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Marquee Viewport with Edge Masks */}
        <div className="marquee-container relative w-full overflow-hidden flex py-3 sm:py-4 -my-1">
          {/* Left Gradient Edge Fade */}
          <div
            className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10"
            aria-hidden="true"
          />

          {/* Right Gradient Edge Fade */}
          <div
            className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10"
            aria-hidden="true"
          />

          {/* Marquee Track: Clean Pure Image Cards with Subtle Institutional Hover */}
          <div className={`marquee-track ${isPaused ? "marquee-paused" : ""}`}>
            {/* 1. Primary Logos (Accessible to Screen Readers) */}
            <div className="flex items-center gap-5">
              {clientLogos.map((logo) => (
                <div
                  key={`logo-primary-${logo.name}`}
                  className="group relative h-[76px] sm:h-[84px] w-[130px] sm:w-[152px] p-3.5 sm:p-4 rounded-2xl bg-white hover:bg-gradient-to-b hover:from-white hover:to-cyan-50/30 border border-slate-200/90 hover:border-cyan-400 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_32px_-4px_rgba(6,182,212,0.22),0_4px_12px_rgba(0,0,0,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex items-center justify-center flex-shrink-0 cursor-pointer overflow-hidden select-none"
                  title={logo.name}
                >
                  {/* Ambient glowing edge reflection on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-cyan-400/15 via-transparent to-blue-500/10"
                  />

                  {/* Diagonal luminous shimmer sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-750 ease-out bg-gradient-to-r from-transparent via-white/80 to-transparent motion-reduce:hidden"
                  />

                  {/* Logo Container with Smooth Grayscale to Color Pop */}
                  <div className="relative w-full h-full flex items-center justify-center z-10">
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      fill
                      sizes="160px"
                      className="object-contain filter grayscale contrast-[0.92] opacity-60 group-hover:grayscale-0 group-hover:contrast-100 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 ease-out"
                    />
                  </div>

                  {/* Bottom Active Cyan Indicator Line on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[2.5px] w-0 group-hover:w-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                  />
                </div>
              ))}
            </div>

            {/* 2. Seamless Loop Duplicate (Hidden from Screen Readers to Prevent Duplicate Announcements) */}
            <div className="flex items-center gap-5" aria-hidden="true">
              {clientLogos.map((logo, index) => (
                <div
                  key={`logo-duplicate-${logo.name}-${index}`}
                  tabIndex={-1}
                  className="group relative h-[76px] sm:h-[84px] w-[130px] sm:w-[152px] p-3.5 sm:p-4 rounded-2xl bg-white hover:bg-gradient-to-b hover:from-white hover:to-cyan-50/30 border border-slate-200/90 hover:border-cyan-400 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_32px_-4px_rgba(6,182,212,0.22),0_4px_12px_rgba(0,0,0,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex items-center justify-center flex-shrink-0 cursor-pointer overflow-hidden select-none"
                >
                  {/* Ambient glowing edge reflection on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-cyan-400/15 via-transparent to-blue-500/10"
                  />

                  {/* Diagonal luminous shimmer sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-750 ease-out bg-gradient-to-r from-transparent via-white/80 to-transparent motion-reduce:hidden"
                  />

                  {/* Logo Container with Smooth Grayscale to Color Pop */}
                  <div className="relative w-full h-full flex items-center justify-center z-10">
                    <Image
                      src={logo.src}
                      alt=""
                      fill
                      sizes="160px"
                      className="object-contain filter grayscale contrast-[0.92] opacity-60 group-hover:grayscale-0 group-hover:contrast-100 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 ease-out"
                    />
                  </div>

                  {/* Bottom Active Cyan Indicator Line on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[2.5px] w-0 group-hover:w-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
