"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { Headphones, Code2, Sparkles, ShieldCheck } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { Button } from "@/components/ui/Button";

export const EnterpriseHero: React.FC = () => {
  const { openEnquiry } = useEnquiry();
  const heroRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const [isIntersecting, setIsIntersecting] = useState(true);

  // Pause repeating SVG animations when offscreen to conserve CPU
  useEffect(() => {
    if (!visualRef.current || typeof IntersectionObserver === "undefined") return;

    try {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsIntersecting(entry.isIntersecting);
        },
        { threshold: 0.05 }
      );

      observer.observe(visualRef.current);
      return () => observer.disconnect();
    } catch {
      // Fallback: stay active without synchronous state update in effect body
    }
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative bg-[#faf9f5] text-[#18181b] border-b border-[#e8e7e1] pt-14 sm:pt-20 md:pt-24 pb-14 sm:pb-20 overflow-hidden"
    >
      {/* Subtle warm background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#18181b 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      <div className="site-wrap relative z-10">
        {/* Editorial Top Eyebrow */}
        <div className="flex justify-center mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#e4e3dd] text-[11px] font-mono uppercase tracking-[0.14em] text-[#5c4eb4] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" aria-hidden="true" />
            <span>Net Bangla Limited · Technology & BPO Services</span>
          </div>
        </div>

        {/* Verbatim Authoritative Client Headline in Large Editorial Serif */}
        <h1 className="font-serif text-[38px] sm:text-[50px] md:text-[62px] lg:text-[72px] leading-[1.08] tracking-[-0.03em] font-normal text-[#18181b] text-center max-w-[980px] mx-auto mb-6 text-balance">
          Empowering Businesses with{" "}
          <span className="italic font-normal text-[#5c4eb4]">
            Expert Outsourcing
          </span>{" "}
          Services
        </h1>

        {/* Verbatim Authoritative Client Paragraph */}
        <p className="font-sans text-[15px] sm:text-[17px] md:text-[18px] leading-[1.75] text-[#575961] text-center max-w-[760px] mx-auto mb-8 sm:mb-10 font-normal">
          Welcome to Net Bangla Ltd, where innovation meets excellence in BPO
          services. Transform your business operations with our comprehensive suite
          of services, tailored to elevate your efficiency and drive success. Discover
          a strategic partnership that goes beyond outsourcing – it’s about achieving
          unparalleled excellence together.
        </p>

        {/* Coherent Balanced Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-14 sm:mb-20">
          <Button
            variant="primary"
            size="lg"
            onClick={(e) => openEnquiry("Business operations", e.currentTarget)}
          >
            Schedule a Meeting with Us
          </Button>

          <Button
            variant="secondary"
            size="lg"
            href="/#services"
            arrowType="diagonal"
          >
            Our Services
          </Button>
        </div>

        {/* Original Animated Service-Network Visual */}
        <div
          ref={visualRef}
          className="relative max-w-[1040px] mx-auto bg-white/70 backdrop-blur-xs border border-[#e8e7e1] rounded-[20px] p-6 sm:p-10 shadow-[0_8px_32px_rgba(24,24,27,0.04)]"
        >
          {/* Top Label */}
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#f0eee6] text-[11px] font-mono uppercase tracking-[0.12em] text-[#6b6d76]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#5c4eb4] animate-pulse" aria-hidden="true" />
              <span>Integrated Service Architecture</span>
            </div>
            <span className="hidden sm:inline text-[#8c8c93]">
              12 Capabilities · 4 Enterprise Pillars
            </span>
          </div>

          {/* Desktop / Tablet Diagram (hidden on mobile, visible md+) */}
          <div className="hidden md:block relative h-[420px] lg:h-[460px] w-full">
            {/* SVG Connection Lines & Animated Signals */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1000 460"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#5c4eb4" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="lineGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#5c4eb4" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Path 1: Center (500, 230) to Top-Left (200, 90) */}
              <path
                id="path-tl"
                d="M 500 230 C 380 230, 280 140, 200 90"
                stroke="url(#lineGrad1)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Path 2: Center (500, 230) to Top-Right (800, 90) */}
              <path
                id="path-tr"
                d="M 500 230 C 620 230, 720 140, 800 90"
                stroke="url(#lineGrad2)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Path 3: Center (500, 230) to Bottom-Left (200, 370) */}
              <path
                id="path-bl"
                d="M 500 230 C 380 230, 280 320, 200 370"
                stroke="url(#lineGrad1)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Path 4: Center (500, 230) to Bottom-Right (800, 370) */}
              <path
                id="path-br"
                d="M 500 230 C 620 230, 720 320, 800 370"
                stroke="url(#lineGrad2)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Restrained animated moving signals (only if in view and motion allowed) */}
              {isIntersecting && (
                <>
                  <circle r="3.5" fill="#5c4eb4" className="motion-safe:block motion-reduce:hidden">
                    <animateMotion
                      dur="5s"
                      repeatCount="indefinite"
                      path="M 500 230 C 380 230, 280 140, 200 90"
                    />
                  </circle>
                  <circle r="3.5" fill="#0ea5e9" className="motion-safe:block motion-reduce:hidden">
                    <animateMotion
                      dur="5s"
                      begin="1.2s"
                      repeatCount="indefinite"
                      path="M 500 230 C 620 230, 720 140, 800 90"
                    />
                  </circle>
                  <circle r="3.5" fill="#0ea5e9" className="motion-safe:block motion-reduce:hidden">
                    <animateMotion
                      dur="5s"
                      begin="2.5s"
                      repeatCount="indefinite"
                      path="M 500 230 C 380 230, 280 320, 200 370"
                    />
                  </circle>
                  <circle r="3.5" fill="#5c4eb4" className="motion-safe:block motion-reduce:hidden">
                    <animateMotion
                      dur="5s"
                      begin="3.7s"
                      repeatCount="indefinite"
                      path="M 500 230 C 620 230, 720 320, 800 370"
                    />
                  </circle>
                </>
              )}
            </svg>

            {/* Central Node: Net Bangla Core */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
              <div className="relative w-20 h-20 rounded-full bg-white border-2 border-[#5c4eb4] shadow-[0_8px_24px_rgba(92,78,180,0.18)] flex items-center justify-center">
                {/* Decorative outer pulse ring */}
                <div className="absolute inset-0 rounded-full border border-[#0ea5e9]/40 animate-ping opacity-25 pointer-events-none" />
                <Image
                  src="/brand/net-bangla-symbol.png"
                  alt="Net Bangla Core"
                  width={42}
                  height={42}
                  className="object-contain"
                />
              </div>
              <span className="mt-2.5 font-mono text-[11px] font-semibold tracking-wider text-[#18181b] uppercase">
                Net Bangla Core
              </span>
              <span className="font-sans text-[11px] text-[#575961]">
                Delivery Governance
              </span>
            </div>

            {/* Node 1: Top-Left (BPO & Operations) */}
            <div className="absolute top-2 left-0 max-w-[240px] z-10 p-3.5 rounded-[12px] bg-white border border-[#e8e7e1] shadow-2xs">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded-[5px] bg-[#5c4eb4]/10 text-[#5c4eb4] flex items-center justify-center">
                  <Headphones className="w-3.5 h-3.5" />
                </div>
                <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] tracking-wider m-0">
                  01 / BPO & Operations
                </h2>
              </div>
              <ul className="text-[11px] leading-[1.5] text-[#575961] list-none p-0 m-0 space-y-0.5">
                <li>• BPO & Contact Center with CRM/CX</li>
                <li>• Finance & Accounting (F&A) BPO</li>
                <li>• IT BPO</li>
              </ul>
            </div>

            {/* Node 2: Top-Right (Software & Web) */}
            <div className="absolute top-2 right-0 max-w-[240px] z-10 p-3.5 rounded-[12px] bg-white border border-[#e8e7e1] shadow-2xs text-left">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded-[5px] bg-[#0ea5e9]/10 text-[#0ea5e9] flex items-center justify-center">
                  <Code2 className="w-3.5 h-3.5" />
                </div>
                <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] tracking-wider m-0">
                  02 / Software & Web
                </h2>
              </div>
              <ul className="text-[11px] leading-[1.5] text-[#575961] list-none p-0 m-0 space-y-0.5">
                <li>• Full Stack & UI/UX Design</li>
                <li>• E-commerce Solutions</li>
                <li>• Backend & Cloud (AWS / Azure)</li>
              </ul>
            </div>

            {/* Node 3: Bottom-Left (AI & Analytics) */}
            <div className="absolute bottom-2 left-0 max-w-[240px] z-10 p-3.5 rounded-[12px] bg-white border border-[#e8e7e1] shadow-2xs">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded-[5px] bg-[#0ea5e9]/10 text-[#0ea5e9] flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] tracking-wider m-0">
                  03 / AI & Analytics
                </h2>
              </div>
              <ul className="text-[11px] leading-[1.5] text-[#575961] list-none p-0 m-0 space-y-0.5">
                <li>• AI-Powered Services</li>
                <li>• Data Analytics & Visualization</li>
                <li>• Analytics & BI</li>
              </ul>
            </div>

            {/* Node 4: Bottom-Right (Growth & Security) */}
            <div className="absolute bottom-2 right-0 max-w-[240px] z-10 p-3.5 rounded-[12px] bg-white border border-[#e8e7e1] shadow-2xs">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded-[5px] bg-[#5c4eb4]/10 text-[#5c4eb4] flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] tracking-wider m-0">
                  04 / Growth & Security
                </h2>
              </div>
              <ul className="text-[11px] leading-[1.5] text-[#575961] list-none p-0 m-0 space-y-0.5">
                <li>• B2B & B2C Lead Gen (AI based)</li>
                <li>• Digital Marketing & Branding</li>
                <li>• IT & Security Services</li>
              </ul>
            </div>
          </div>

          {/* Mobile Simplified Diagram (<768px): Purpose-built clean vertical flow */}
          <div className="md:hidden flex flex-col items-center space-y-4">
            {/* Center Core Hub */}
            <div className="flex items-center gap-3 p-3 rounded-full bg-[#faf9f5] border border-[#5c4eb4]/30 shadow-2xs">
              <div className="w-10 h-10 rounded-full bg-white border border-[#5c4eb4] flex items-center justify-center shrink-0">
                <Image
                  src="/brand/net-bangla-symbol.png"
                  alt="Net Bangla Core"
                  width={22}
                  height={22}
                  className="object-contain"
                />
              </div>
              <div className="pr-3">
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#18181b]">
                  Net Bangla Hub
                </span>
                <span className="block font-sans text-[10px] text-[#575961]">
                  Delivery Governance
                </span>
              </div>
            </div>

            {/* Vertical Connecting Bus */}
            <div className="w-0.5 h-6 bg-gradient-to-b from-[#5c4eb4] to-[#0ea5e9]" aria-hidden="true" />

            {/* 4 Connected Category Cards */}
            <div className="w-full grid grid-cols-1 gap-3">
              <div className="p-3.5 rounded-[10px] bg-white border border-[#e8e7e1]">
                <div className="flex items-center gap-2 mb-1">
                  <Headphones className="w-3.5 h-3.5 text-[#5c4eb4]" />
                  <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] m-0">
                    01 / BPO & Operations
                  </h2>
                </div>
                <p className="font-sans text-[12px] text-[#575961] m-0 leading-relaxed">
                  BPO & Contact Center with CRM/CX · Finance & Accounting (F&A) BPO · IT BPO
                </p>
              </div>

              <div className="p-3.5 rounded-[10px] bg-white border border-[#e8e7e1]">
                <div className="flex items-center gap-2 mb-1">
                  <Code2 className="w-3.5 h-3.5 text-[#0ea5e9]" />
                  <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] m-0">
                    02 / Software & Web
                  </h2>
                </div>
                <p className="font-sans text-[12px] text-[#575961] m-0 leading-relaxed">
                  Full Stack Website & UI/UX · E-commerce Solutions · Cloud & Backend (AWS/Azure)
                </p>
              </div>

              <div className="p-3.5 rounded-[10px] bg-white border border-[#e8e7e1]">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#0ea5e9]" />
                  <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] m-0">
                    03 / AI & Analytics
                  </h2>
                </div>
                <p className="font-sans text-[12px] text-[#575961] m-0 leading-relaxed">
                  AI-Powered Services · Data Analytics & Visualization · Business Intelligence (BI)
                </p>
              </div>

              <div className="p-3.5 rounded-[10px] bg-white border border-[#e8e7e1]">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#5c4eb4]" />
                  <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] m-0">
                    04 / Growth & Security
                  </h2>
                </div>
                <p className="font-sans text-[12px] text-[#575961] m-0 leading-relaxed">
                  B2B & B2C Lead Generation (AI based) · Digital Marketing & Branding · IT & Security Services
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Caption */}
          <div className="text-center pt-6 mt-6 border-t border-[#f0eee6]">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#8c8c93]">
              Illustrative Service Architecture Overview · Multi-disciplinary Enterprise Delivery
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
