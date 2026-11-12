"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { useEnquiry } from "@/context/EnquiryContext";

export const EnterpriseHero: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  const heroRef = useRef<HTMLElement>(null);
  const btnVisualRef = useRef<HTMLSpanElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const visualEl = btnVisualRef.current;
    const lightEl = lightRef.current;

    return () => {
      if (visualEl) gsap.killTweensOf(visualEl);
      if (lightEl) gsap.killTweensOf(lightEl);
    };
  }, []);

  // Subtle pointer-responsive ambient light on the hero visual only
  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (typeof window === "undefined") return;
    const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced || !heroRef.current || !lightRef.current) return;

    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    lightRef.current.style.background = `radial-gradient(650px circle at ${x}px ${y}px, rgba(56, 189, 248, 0.09), rgba(99, 102, 241, 0.05), transparent 70%)`;

    gsap.to(lightRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleHeroPointerLeave = () => {
    if (!lightRef.current) return;
    gsap.to(lightRef.current, {
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  // Restrained magnetic response on inner visual wrapper only (hit area remains fixed)
  const handleCtaPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (typeof window === "undefined") return;
    const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced || !btnVisualRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    const maxDist = 3;
    const x = Math.max(-maxDist, Math.min(maxDist, offsetX * 0.12));
    const y = Math.max(-maxDist, Math.min(maxDist, offsetY * 0.12));

    gsap.to(btnVisualRef.current, {
      x,
      y,
      duration: 0.2,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleCtaPointerLeave = () => {
    if (!btnVisualRef.current) return;
    gsap.to(btnVisualRef.current, {
      x: 0,
      y: 0,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className="relative min-h-[660px] md:min-h-[720px] lg:min-h-[780px] bg-[#07192b] text-white overflow-hidden flex flex-col justify-between"
    >
      {/* Background Photography with intentional crop and layered color treatments */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/operations.jpg"
          alt="Business operations and technology workspace"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] lg:object-right opacity-30 brightness-[0.85] contrast-[1.12]"
        />
        {/* Layered corporate gradients: deep navy to transparent, with subtle brand violet/cyan ambient touch */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07192b] via-[#07192b]/95 md:via-[#07192b]/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07192b] via-transparent to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0b2742]/50 via-transparent to-[#4f46e5]/10 pointer-events-none" />
      </div>

      {/* Subtle Pointer-Responsive Ambient Light (Fine pointers only) */}
      <div
        ref={lightRef}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity"
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div className="relative z-20 site-wrap pt-12 md:pt-20 pb-12 flex-1 flex flex-col justify-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs text-[11px] font-medium tracking-wide text-[#bce4f5] mb-6 w-fit animate-hero-kicker">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" aria-hidden="true" />
          <span>NET BANGLA LIMITED · BPO & TECHNOLOGY SERVICES</span>
        </div>

        {/* Verbatim Authoritative Client Headline */}
        <h1 className="text-[36px] sm:text-[48px] md:text-[56px] lg:text-[64px] xl:text-[70px] leading-[1.12] tracking-[-1.5px] sm:tracking-[-2.4px] font-semibold text-white max-w-[880px] my-3 sm:my-5 animate-hero-h1">
          Empowering Businesses{" "}
          <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d4ebf8] to-[#9adcf0]">
            with Expert Outsourcing Services
          </span>
        </h1>

        {/* Verbatim Authoritative Client Paragraph */}
        <p className="text-[15px] sm:text-[17px] md:text-[18px] leading-[1.78] text-[#c7d9e7] max-w-[640px] font-normal mb-8 sm:mb-10 animate-hero-lead">
          Welcome to Net Bangla Ltd, where innovation meets excellence in BPO
          services. Transform your business operations with our comprehensive suite
          of services, tailored to elevate your efficiency and drive success. Discover
          a strategic partnership that goes beyond outsourcing – it’s about achieving
          unparalleled excellence together.
        </p>

        {/* Cohesive Contemporary Button Group */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 animate-hero-actions">
          {/* Primary CTA: Button hit-area fixed; inner visual wrapper receives magnetic translation */}
          <button
            type="button"
            onClick={(e) => openEnquiry("Business operations", e.currentTarget)}
            onPointerMove={handleCtaPointerMove}
            onPointerLeave={handleCtaPointerLeave}
            className="group relative inline-flex items-center min-h-[50px] px-6 sm:px-7 py-3.5 bg-gradient-to-b from-[#1772a8] to-[#105985] hover:from-[#1b80bc] hover:to-[#136697] text-white text-[13px] sm:text-[14px] font-semibold rounded-[11px] border border-[#278fcb]/60 shadow-[0_4px_16px_rgba(10,45,70,0.32),inset_0_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_6px_22px_rgba(10,45,70,0.4)] active:scale-[0.98] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07192b]"
          >
            <span
              ref={btnVisualRef}
              className="inline-flex items-center justify-between gap-4 will-change-transform pointer-events-none"
            >
              <span>Schedule a Meeting with Us</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </button>

          {/* Secondary CTA */}
          <Link
            href="/#services"
            className="group inline-flex items-center gap-2.5 min-h-[50px] px-6 py-3.5 bg-white/10 hover:bg-white/18 text-white text-[13px] sm:text-[14px] font-medium rounded-[11px] border border-white/20 hover:border-white/35 backdrop-blur-xs shadow-xs active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07192b]"
          >
            <span>Explore our capabilities</span>
            <ArrowUpRight
              className="w-4 h-4 text-[#9adcf0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      {/* Hero Foot Divider: Institutional Summary Bar */}
      <div className="relative z-20 border-t border-white/15 py-5 sm:py-6 bg-[#061524]/60 backdrop-blur-xs">
        <div className="site-wrap flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[10px] sm:text-[11px] tracking-[1.4px] text-[#9eb8cb]">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" aria-hidden="true" />
            <span>ENTERPRISE BPO & STRATEGIC IT OPERATIONS</span>
          </span>
          <span className="hidden sm:inline text-[#7a9bb3]">
            DHAKA HEADQUARTERS · BANGLADESH
          </span>
        </div>
      </div>
    </section>
  );
};
