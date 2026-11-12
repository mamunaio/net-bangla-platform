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

  // Pause repeating SVG signal animations when offscreen to conserve CPU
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
      className="relative bg-[#faf9f5] text-[#18181b] border-b border-[#e8e7e1] pt-16 sm:pt-22 md:pt-28 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Subtle warm background ambient grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#18181b 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      <div className="site-wrap relative z-10">
        {/* Editorial Eyebrow */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#e4e3dd] text-[11px] font-mono uppercase tracking-[0.16em] text-[#5c4eb4] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" aria-hidden="true" />
            <span>Net Bangla Limited · Technology & BPO Services</span>
          </div>
        </div>

        {/* Verbatim Authoritative Client Headline in Large Editorial Serif */}
        <h1 className="font-serif text-[42px] sm:text-[54px] md:text-[66px] lg:text-[76px] leading-[1.06] tracking-[-0.03em] font-normal text-[#18181b] text-center max-w-[1020px] mx-auto mb-6 sm:mb-8 text-balance">
          Empowering Businesses with{" "}
          <span className="font-normal text-[#18181b]">
            Expert Outsourcing
          </span>{" "}
          Services
        </h1>

        {/* Verbatim Authoritative Client Paragraph */}
        <p className="font-sans text-[16px] sm:text-[18px] md:text-[19px] leading-[1.78] text-[#575961] text-center max-w-[780px] mx-auto mb-10 sm:mb-12 font-normal">
          Welcome to Net Bangla Ltd, where innovation meets excellence in BPO
          services. Transform your business operations with our comprehensive suite
          of services, tailored to elevate your efficiency and drive success. Discover
          a strategic partnership that goes beyond outsourcing – it’s about achieving
          unparalleled excellence together.
        </p>

        {/* Coherent Balanced Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 sm:mb-24">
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

        {/* Large Open Service-Network Illustration directly on the warm page canvas */}
        <div
          ref={visualRef}
          className="relative max-w-[1120px] mx-auto"
        >
          {/* Desktop & Tablet Open Network Illustration (hidden on mobile, visible md+) */}
          <div className="hidden md:block relative h-[500px] lg:h-[540px] w-full">
            {/* SVG Connection Lines & Animated Signals */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1100 520"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="curve1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#5c4eb4" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.25" />
                </linearGradient>
                <linearGradient id="curve2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#5c4eb4" stopOpacity="0.25" />
                </linearGradient>
              </defs>

              {/* Path 1: Center (550, 260) to Top-Left (220, 100) */}
              <path
                id="curve-tl"
                d="M 550 260 C 420 260, 310 160, 220 100"
                stroke="url(#curve1)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Path 2: Center (550, 260) to Top-Right (880, 100) */}
              <path
                id="curve-tr"
                d="M 550 260 C 680 260, 790 160, 880 100"
                stroke="url(#curve2)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Path 3: Center (550, 260) to Bottom-Left (220, 420) */}
              <path
                id="curve-bl"
                d="M 550 260 C 420 260, 310 360, 220 420"
                stroke="url(#curve1)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Path 4: Center (550, 260) to Bottom-Right (880, 420) */}
              <path
                id="curve-br"
                d="M 550 260 C 680 260, 790 360, 880 420"
                stroke="url(#curve2)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Restrained animated moving signals */}
              {isIntersecting && (
                <>
                  <circle r="3.5" fill="#5c4eb4" className="motion-safe:block motion-reduce:hidden">
                    <animateMotion
                      dur="5.5s"
                      repeatCount="indefinite"
                      path="M 550 260 C 420 260, 310 160, 220 100"
                    />
                  </circle>
                  <circle r="3.5" fill="#0ea5e9" className="motion-safe:block motion-reduce:hidden">
                    <animateMotion
                      dur="5.5s"
                      begin="1.4s"
                      repeatCount="indefinite"
                      path="M 550 260 C 680 260, 790 160, 880 100"
                    />
                  </circle>
                  <circle r="3.5" fill="#0ea5e9" className="motion-safe:block motion-reduce:hidden">
                    <animateMotion
                      dur="5.5s"
                      begin="2.8s"
                      repeatCount="indefinite"
                      path="M 550 260 C 420 260, 310 360, 220 420"
                    />
                  </circle>
                  <circle r="3.5" fill="#5c4eb4" className="motion-safe:block motion-reduce:hidden">
                    <animateMotion
                      dur="5.5s"
                      begin="4.2s"
                      repeatCount="indefinite"
                      path="M 550 260 C 680 260, 790 360, 880 420"
                    />
                  </circle>
                </>
              )}
            </svg>

            {/* Central Identity: Net Bangla Core */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
              <div className="relative w-24 h-24 rounded-full bg-white border-2 border-[#5c4eb4] shadow-[0_12px_32px_rgba(92,78,180,0.18)] flex items-center justify-center">
                {/* Decorative subtle pulse ring */}
                <div className="absolute inset-0 rounded-full border border-[#0ea5e9]/40 animate-ping opacity-25 pointer-events-none" />
                <Image
                  src="/brand/net-bangla-symbol.png"
                  alt="Net Bangla Core"
                  width={50}
                  height={50}
                  className="object-contain"
                />
              </div>
              <span className="mt-3 font-mono text-[12px] font-semibold tracking-wider text-[#18181b] uppercase">
                Net Bangla
              </span>
              <span className="font-sans text-[12px] text-[#575961]">
                Integrated Service Hub
              </span>
            </div>

            {/* Node 1: Top-Left (BPO & Operations) */}
            <div className="absolute top-4 left-0 max-w-[270px] z-10 p-4 sm:p-5 rounded-[14px] bg-white border border-[#e4e3dd] shadow-2xs hover:shadow-xs transition-shadow">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 rounded-[6px] bg-[#5c4eb4]/10 text-[#5c4eb4] flex items-center justify-center">
                  <Headphones className="w-4 h-4" />
                </div>
                <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] tracking-wider m-0">
                  01 / BPO & Operations
                </h2>
              </div>
              <ul className="text-[12px] leading-[1.6] text-[#575961] list-none p-0 m-0 space-y-1">
                <li>• BPO & Contact Center with CRM/CX</li>
                <li>• Finance & Accounting (F&A) BPO</li>
                <li>• IT BPO</li>
              </ul>
            </div>

            {/* Node 2: Top-Right (Software & Web) */}
            <div className="absolute top-4 right-0 max-w-[270px] z-10 p-4 sm:p-5 rounded-[14px] bg-white border border-[#e4e3dd] shadow-2xs hover:shadow-xs transition-shadow text-left">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 rounded-[6px] bg-[#0ea5e9]/10 text-[#0ea5e9] flex items-center justify-center">
                  <Code2 className="w-4 h-4" />
                </div>
                <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] tracking-wider m-0">
                  02 / Software & Web
                </h2>
              </div>
              <ul className="text-[12px] leading-[1.6] text-[#575961] list-none p-0 m-0 space-y-1">
                <li>• Full Stack Website & UI/UX Design</li>
                <li>• E-commerce Solutions</li>
                <li>• Backend & Cloud (AWS / Azure)</li>
              </ul>
            </div>

            {/* Node 3: Bottom-Left (AI & Analytics) */}
            <div className="absolute bottom-4 left-0 max-w-[270px] z-10 p-4 sm:p-5 rounded-[14px] bg-white border border-[#e4e3dd] shadow-2xs hover:shadow-xs transition-shadow">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 rounded-[6px] bg-[#0ea5e9]/10 text-[#0ea5e9] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] tracking-wider m-0">
                  03 / AI & Analytics
                </h2>
              </div>
              <ul className="text-[12px] leading-[1.6] text-[#575961] list-none p-0 m-0 space-y-1">
                <li>• AI-Powered Services</li>
                <li>• Data Analytics & Visualization</li>
                <li>• Analytics & BI</li>
              </ul>
            </div>

            {/* Node 4: Bottom-Right (Growth & Security) */}
            <div className="absolute bottom-4 right-0 max-w-[270px] z-10 p-4 sm:p-5 rounded-[14px] bg-white border border-[#e4e3dd] shadow-2xs hover:shadow-xs transition-shadow">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 rounded-[6px] bg-[#5c4eb4]/10 text-[#5c4eb4] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] tracking-wider m-0">
                  04 / Growth & Security
                </h2>
              </div>
              <ul className="text-[12px] leading-[1.6] text-[#575961] list-none p-0 m-0 space-y-1">
                <li>• B2B & B2C Lead Gen (AI based)</li>
                <li>• Digital Marketing & Branding</li>
                <li>• IT & Security Services</li>
              </ul>
            </div>
          </div>

          {/* Mobile Open Flow (<768px): Purpose-built clean vertical diagram directly on canvas */}
          <div className="md:hidden flex flex-col items-center space-y-4">
            {/* Central Identity Node */}
            <div className="flex items-center gap-3.5 p-3.5 rounded-full bg-white border border-[#e4e3dd] shadow-2xs">
              <div className="w-11 h-11 rounded-full bg-[#faf9f5] border border-[#5c4eb4] flex items-center justify-center shrink-0">
                <Image
                  src="/brand/net-bangla-symbol.png"
                  alt="Net Bangla Core"
                  width={26}
                  height={26}
                  className="object-contain"
                />
              </div>
              <div className="pr-4">
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#18181b]">
                  Net Bangla
                </span>
                <span className="block font-sans text-[11px] text-[#575961]">
                  Integrated Service Hub
                </span>
              </div>
            </div>

            {/* Vertical Connecting Bus */}
            <div className="w-0.5 h-6 bg-gradient-to-b from-[#5c4eb4] to-[#0ea5e9]" aria-hidden="true" />

            {/* 4 Connected Category Cards */}
            <div className="w-full grid grid-cols-1 gap-3">
              <div className="p-4 rounded-[12px] bg-white border border-[#e4e3dd] shadow-2xs">
                <div className="flex items-center gap-2 mb-1.5">
                  <Headphones className="w-4 h-4 text-[#5c4eb4]" />
                  <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] m-0">
                    01 / BPO & Operations
                  </h2>
                </div>
                <p className="font-sans text-[12px] text-[#575961] m-0 leading-relaxed">
                  BPO & Contact Center with CRM/CX · Finance & Accounting (F&A) BPO · IT BPO
                </p>
              </div>

              <div className="p-4 rounded-[12px] bg-white border border-[#e4e3dd] shadow-2xs">
                <div className="flex items-center gap-2 mb-1.5">
                  <Code2 className="w-4 h-4 text-[#0ea5e9]" />
                  <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] m-0">
                    02 / Software & Web
                  </h2>
                </div>
                <p className="font-sans text-[12px] text-[#575961] m-0 leading-relaxed">
                  Full Stack Website & UI/UX · E-commerce Solutions · Cloud & Backend (AWS/Azure)
                </p>
              </div>

              <div className="p-4 rounded-[12px] bg-white border border-[#e4e3dd] shadow-2xs">
                <div className="flex items-center gap-2 mb-1.5">
                  <Sparkles className="w-4 h-4 text-[#0ea5e9]" />
                  <h2 className="font-mono text-[11px] font-semibold uppercase text-[#18181b] m-0">
                    03 / AI & Analytics
                  </h2>
                </div>
                <p className="font-sans text-[12px] text-[#575961] m-0 leading-relaxed">
                  AI-Powered Services · Data Analytics & Visualization · Business Intelligence (BI)
                </p>
              </div>

              <div className="p-4 rounded-[12px] bg-white border border-[#e4e3dd] shadow-2xs">
                <div className="flex items-center gap-2 mb-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#5c4eb4]" />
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
        </div>
      </div>
    </section>
  );
};
