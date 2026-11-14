"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  CheckCircle2,
  LayoutGrid,
  SlidersHorizontal,
  ArrowUpRight,
  Phone,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

type Category = "all" | "bpo" | "infrastructure" | "telecom";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  category: "bpo" | "infrastructure" | "telecom";
  tag: string;
  contractScope: string;
  quote: string;
  avatar: string;
  location?: string;
}

// Hoisted Static Array (Zero Heap Re-allocations during component re-renders)
const TESTIMONIALS: Testimonial[] = [
  {
    id: "marc-zaragoza",
    name: "Marc Zaragoza",
    role: "CEO and Co-founder, Essential Outsourcing",
    category: "bpo",
    tag: "BPO & Contact Center",
    contractScope: "Dedicated Contact Center Pods & Multichannel CX",
    quote:
      "Net Bangla Limited is a more cost-effective way to support our business as a Partner than anything we've done before. We have been very pleased with their ethical approach. Our business has made great progress in all aspects with Net Bangla Limited BPO and its Contact Center services.",
    avatar: "/reviews/marc-zaragoza.png",
    location: "Catalonia, Spain",
  },
  {
    id: "dr-duke-chowdhury",
    name: "Dr. Duke Chowdhury",
    role: "Director, Christian Memorial Hospital",
    category: "infrastructure",
    tag: "Healthcare IT & Safety",
    contractScope: "Hospital IT Infrastructure, Telecom & Security Systems",
    quote:
      "Net Bangla Limited executed a vital technology upgrade for Christian Memorial Hospital, expertly managing our core IT Infrastructure, Telecom setup, and Safety systems. Their professional and capable team delivered a robust, secure foundation that has significantly improved our long-term operational efficiency.",
    avatar: "/reviews/dr-duke-chowdhury.png",
    location: "Brahmanbaria, Bangladesh",
  },
  {
    id: "robi-parlance",
    name: "ROBI Axiata Limited",
    role: "Telecom Surveys, R&D & Telecom VAS Operations",
    category: "telecom",
    tag: "Telecom Surveys & VAS",
    contractScope: "National Telecom Field Surveys & VAS Operations",
    quote:
      "The comprehensive support provided by Net Bangla Limited covers our Telecom Surveys, Data Entry, R&D, and VAS Projects. They consistently ensure exceptional data precision and operational excellence for the Parlance Project. We highly recommend Net Bangla Limited for expertly managing diverse telecom services.",
    avatar: "/reviews/robi-parlance-project.png",
    location: "Bangladesh",
  },
  {
    id: "asia-telecom",
    name: "Asia Telecom",
    role: "Enterprise Telecom BI & Data Analytics",
    category: "telecom",
    tag: "Data Analysis & BI",
    contractScope: "Enterprise Telecom BI & Data Analytics",
    quote:
      "We engaged Net Bangla Limited for essential Data Analysis services to optimize our telecom performance here in Hong Kong. By leveraging their advanced analytics and precise reporting, we gain valuable strategic insights. Net Bangla Limited has proven to be a reliable partner dedicated to high-quality results and operational improvement.",
    avatar: "/reviews/asia-telecom-hong-kong.png",
    location: "Hong Kong",
  },
  {
    id: "shamsud-tabrij",
    name: "Shamsud Tabrij Shumon",
    role: "Manager, Tabrij Trade Link",
    category: "infrastructure",
    tag: "Enterprise IT Support",
    contractScope: "Managed Digital Infrastructure & Daily Support",
    quote:
      "Net Bangla Limited has been a valuable partner for Tabrij Trade Link. Their professional IT and digital support streamlined our daily operations and significantly improved our business efficiency. We highly recommend their dedicated team for consistently delivering reliable and high-quality solutions.",
    avatar: "/reviews/shamsud-tabrij-shumon.png",
    location: "Bangladesh",
  },
  {
    id: "prasad-siriwardena",
    name: "Prasad Siriwardena",
    role: "MD, Sterling BPO Solutions Pvt Ltd",
    category: "bpo",
    tag: "Contact Center & CX",
    contractScope: "24/7 Omnichannel Inbound & Outbound CX Management",
    quote:
      "We always look forward to work with Net Bangla LTD, as they serve our clients like their own. Client support and satisfaction are synonyms for Net Bangla BPO. Their contact center executives manage the process that no client call goes unattended. They have not just helped us retain existing customers, but also helped us win new clients.",
    avatar: "/reviews/prasad-siriwardena.png",
    location: "Sri Lanka",
  },
  {
    id: "nesco-bogura",
    name: "NESCO (Northern Electricity Supply Company)",
    role: "Data Center Design and Development",
    category: "infrastructure",
    tag: "Data Center Infrastructure",
    contractScope: "Mission-Critical Regional Data Center Architecture",
    quote:
      "Net Bangla Limited successfully designed and developed our complete Data Center Infrastructure. Their innovative approach and expertise ensured this crucial implementation provides secure and highly efficient digital operations for NESCO, Bogura. We rely on Net Bangla Limited for delivering robust foundational infrastructure.",
    avatar: "/reviews/nesco-bogura.png",
    location: "Bogura, Bangladesh",
  },
];

// Reusable Luxury Endorsement Card Component
const TestimonialCard: React.FC<{ item: Testimonial }> = ({ item }) => {
  return (
    <article className="group h-full relative rounded-[28px] sm:rounded-[32px] bg-white border border-[#e2e0d8] hover:border-cyan-400/60 shadow-[0_12px_35px_rgba(0,0,0,0.04)] hover:shadow-[0_22px_50px_rgba(8,145,178,0.1),0_4px_14px_rgba(0,0,0,0.03)] hover:-translate-y-1.5 transition-[transform,box-shadow,border-color] duration-300 p-6 sm:p-8 flex flex-col justify-between overflow-hidden cursor-default">
      {/* Top Ambient Sheen Beam on Hover */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      />

      <div>
        {/* Top Row: Institutional Trust Badge + Domain Tag */}
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-[11px] font-mono font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>Verified Partnership</span>
          </div>
          <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100/90 group-hover:bg-cyan-50/90 border border-slate-200/80 group-hover:border-cyan-200 text-slate-700 group-hover:text-cyan-900 shrink-0 transition-[background-color,border-color,color] duration-200">
            {item.tag}
          </span>
        </div>

        {/* Quote Mark & Scope Eyebrow */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-cyan-50/90 group-hover:bg-cyan-600 border border-cyan-100 group-hover:border-cyan-600 text-cyan-800 group-hover:text-white flex items-center justify-center shrink-0 shadow-2xs transition-[background-color,border-color,color] duration-250">
            <Quote className="w-4.5 h-4.5" aria-hidden="true" />
          </div>
          <div className="text-right">
            <span className="block font-mono text-[10.5px] uppercase tracking-wider text-cyan-800 font-semibold truncate max-w-[190px]">
              {item.contractScope}
            </span>
          </div>
        </div>

        {/* Verbatim Quote Body with Rich Typographic Contrast */}
        <p className="font-sans text-[14.5px] sm:text-[15px] leading-[1.74] text-slate-700 font-normal m-0 mb-6 group-hover:text-slate-900 transition-colors">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      {/* Author / Client Profile Footer */}
      <div className="pt-4.5 border-t border-slate-100 flex items-center gap-3.5 mt-auto">
        {/* Avatar / Logo Frame */}
        <div className="relative w-12 h-12 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 group-hover:border-cyan-400/60 shadow-2xs shrink-0 transition-colors duration-200 p-0.5 flex items-center justify-center">
          <Image
            src={item.avatar}
            alt={item.name}
            fill
            sizes="48px"
            className="object-cover object-center rounded-xl"
          />
        </div>

        {/* Name, Designation & Origin */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-sans text-sm sm:text-[14.5px] font-bold text-slate-950 truncate group-hover:text-cyan-950 transition-colors">
              {item.name}
            </span>
            {item.location && (
              <span className="font-mono text-[11px] text-slate-400 group-hover:text-slate-600 shrink-0">
                {item.location}
              </span>
            )}
          </div>
          <span className="block font-sans text-xs text-slate-600 leading-snug mt-0.5 line-clamp-2">
            {item.role}
          </span>
        </div>
      </div>
    </article>
  );
};

export const TestimonialsSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  // State management
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel");
  const [visibleCount, setVisibleCount] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  // Performance: Mutable Refs for Touch gestures
  const touchStartRef = useRef<number | null>(null);
  const touchEndRef = useRef<number | null>(null);

  // Filtered list
  const filteredTestimonials = activeCategory === "all"
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) => t.category === activeCategory);

  const totalItems = filteredTestimonials.length;

  // Responsive Breakpoint Listener
  useEffect(() => {
    const mqlMobile = window.matchMedia("(max-width: 639px)");
    const mqlTablet = window.matchMedia("(min-width: 640px) and (max-width: 1023px)");

    const updateCount = () => {
      if (mqlMobile.matches) {
        setVisibleCount(1);
      } else if (mqlTablet.matches) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    updateCount();
    mqlMobile.addEventListener("change", updateCount);
    mqlTablet.addEventListener("change", updateCount);

    return () => {
      mqlMobile.removeEventListener("change", updateCount);
      mqlTablet.removeEventListener("change", updateCount);
    };
  }, []);

  const maxIndex = Math.max(0, totalItems - visibleCount);
  const clampedIndex = Math.min(currentIndex, maxIndex);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 3000);
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 3000);
  }, [maxIndex]);

  // Periodic Auto-Slide Effect (moves review cards smoothly right-to-left)
  useEffect(() => {
    if (viewMode !== "carousel" || isPaused || maxIndex <= 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
    }, 4500);

    return () => clearInterval(timer);
  }, [viewMode, isPaused, maxIndex]);

  // Touch handlers using refs
  const onTouchStartHandler = (e: React.TouchEvent) => {
    touchEndRef.current = null;
    touchStartRef.current = e.targetTouches[0].clientX;
  };

  const onTouchMoveHandler = (e: React.TouchEvent) => {
    touchEndRef.current = e.targetTouches[0].clientX;
  };

  const onTouchEndHandler = () => {
    if (!touchStartRef.current || !touchEndRef.current) return;
    const distance = touchStartRef.current - touchEndRef.current;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
  };

  // Keyboard navigation handler for carousel
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 lg:py-28 bg-[#faf9f5] border-b border-[#e8e7e1] relative overflow-hidden"
      aria-label="Verified Enterprise Endorsements"
    >
      {/* Subtle Architectural Dot Grid Overlay */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#091e300d_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60"
        aria-hidden="true"
      />

      <div className="site-wrap relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-950 font-sans text-xs tracking-wider font-semibold mb-5">
              <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
              <span>Verified Enterprise Endorsements &bull; Client Perspectives</span>
            </div>

            {/* Authoritative Headline in Solid Corporate Ink */}
            <h2 className="font-sans text-[32px] sm:text-[44px] lg:text-[48px] leading-[1.12] font-bold text-slate-950 tracking-[-0.03em] mb-4 text-balance">
              Proven Operational Excellence:{" "}
              <span className="text-cyan-700">
                What Our Partners Say
              </span>
            </h2>

            <p className="font-sans text-[15.5px] sm:text-[17px] text-slate-700 leading-[1.7] text-balance font-normal">
              Authentic feedback from enterprise leaders, public sector authorities, and global partners who rely on Net Bangla Limited for mission-critical operations.
            </p>
          </div>

          {/* Controls: View Mode Toggle + Navigation Chevrons */}
          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Toggle Button */}
            <button
              type="button"
              onClick={() => setViewMode(viewMode === "carousel" ? "grid" : "carousel")}
              className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-full bg-white hover:bg-cyan-50/60 border border-[#e2e0d8] hover:border-cyan-400 text-slate-800 hover:text-cyan-950 font-sans text-xs sm:text-sm font-semibold shadow-2xs hover:shadow-xs active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-[background-color,border-color,box-shadow,color,transform] duration-200 cursor-pointer"
              title="Toggle All Reviews View"
            >
              {viewMode === "carousel" ? (
                <>
                  <LayoutGrid className="w-4 h-4 text-cyan-700" aria-hidden="true" />
                  <span>View All Grid ({TESTIMONIALS.length})</span>
                </>
              ) : (
                <>
                  <SlidersHorizontal className="w-4 h-4 text-cyan-700" aria-hidden="true" />
                  <span>Interactive Carousel</span>
                </>
              )}
            </button>

            {/* Slider Navigation Arrows (in carousel mode) */}
            {viewMode === "carousel" && (
              <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-white border border-[#e2e0d8] shadow-2xs">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={clampedIndex === 0}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:text-cyan-700 hover:bg-cyan-50/70 disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-colors cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <div className="w-[1px] h-4 bg-slate-200" aria-hidden="true" />
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={clampedIndex >= maxIndex}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:text-cyan-700 hover:bg-cyan-50/70 disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-colors cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8 sm:mb-10">
          {[
            { id: "all" as Category, label: `All Endorsements (${TESTIMONIALS.length})` },
            { id: "bpo" as Category, label: "BPO & Contact Center" },
            { id: "infrastructure" as Category, label: "IT & Infrastructure" },
            { id: "telecom" as Category, label: "Telecom & Analytics" },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                setCurrentIndex(0);
              }}
              className={`px-4.5 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold transition-[background-color,border-color,color,box-shadow] duration-200 cursor-pointer active:scale-[0.98] ${activeCategory === cat.id
                  ? "bg-slate-950 text-white shadow-sm border border-slate-800"
                  : "bg-white hover:bg-cyan-50/60 text-slate-700 hover:text-cyan-950 border border-[#e2e0d8] hover:border-cyan-300 shadow-2xs"
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* =========================================================
            CONTENT VIEW: ACCESSIBLE WAI-ARIA CAROUSEL VS BENTO GRID
            ========================================================= */}
        {viewMode === "carousel" ? (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Verified Enterprise Client Endorsements"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            className="relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-3xl group/carousel"
            onTouchStart={(e) => {
              setIsPaused(true);
              onTouchStartHandler(e);
            }}
            onTouchMove={onTouchMoveHandler}
            onTouchEnd={() => {
              onTouchEndHandler();
              setTimeout(() => setIsPaused(false), 2500);
            }}
          >
            {/* Sliding Track with Accessible Live Region */}
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translateX(-${clampedIndex * (100 / visibleCount)}%)`,
              }}
              aria-live="polite"
              aria-atomic="false"
            >
              {filteredTestimonials.map((item, idx) => {
                const isVisible = idx >= clampedIndex && idx < clampedIndex + visibleCount;
                return (
                  <div
                    key={item.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`Endorsement ${idx + 1} of ${totalItems}`}
                    aria-hidden={!isVisible}
                    tabIndex={isVisible ? 0 : -1}
                    className="px-2.5 sm:px-3 shrink-0"
                    style={{ width: `${100 / visibleCount}%` }}
                  >
                    <TestimonialCard item={item} />
                  </div>
                );
              })}
            </div>

            {/* Semantic Pagination Dot Indicators + Live Auto-Slide Telemetry Pill */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mt-8 sm:mt-10">
              <div
                role="tablist"
                aria-label="Endorsement slides"
                className="flex items-center gap-2"
              >
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={clampedIndex === idx}
                    aria-label={`Slide ${idx + 1} of ${maxIndex + 1}`}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setIsPaused(true);
                      setTimeout(() => setIsPaused(false), 3000);
                    }}
                    className={`h-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-[width,background-color] duration-300 cursor-pointer ${clampedIndex === idx
                        ? "w-8 bg-cyan-700"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                      }`}
                  />
                ))}
              </div>

              {/* Live Auto-Slide Telemetry Pill */}
              {maxIndex > 0 && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100/90 border border-slate-200/80 text-[11px] font-mono text-slate-500">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isPaused ? "bg-amber-400" : "bg-emerald-400 animate-pulse"
                    }`}
                    aria-hidden="true"
                  />
                  <span>{isPaused ? "Paused on hover" : "Auto-sliding (4.5s)"}</span>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Bento Grid View of All Endorsements (Zero JSX Duplication) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredTestimonials.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {/* Bottom Executive Cinema Partnership Banner */}
        <div className="mt-14 sm:mt-20 p-8 sm:p-10 lg:p-12 rounded-[32px] sm:rounded-[40px] bg-slate-950 text-white flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8 shadow-[0_24px_65px_rgba(15,23,42,0.3)] relative overflow-hidden border border-slate-800/90 hover:border-cyan-500/40 group/banner transition-[border-color,box-shadow] duration-300">
          {/* Subtle Ambient Radial Lighting Bloom */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br from-cyan-500/15 to-transparent rounded-full blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono font-semibold mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" aria-hidden="true" />
              <span className="text-emerald-400 uppercase tracking-wider text-[11px]">Enterprise Onboarding Open</span>
            </div>
            <h3 className="font-sans text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-white mb-2 leading-snug">
              Join Over 120+ Global Enterprises Partnering with Net Bangla
            </h3>
            <p className="font-sans text-sm sm:text-[15px] text-slate-300 leading-relaxed font-normal m-0">
              Transform your operational efficiency with bank-grade contact centers, 99.8% SLAs, and dedicated specialist pods tailored to your exact regulatory requirements.
            </p>
          </div>

          {/* Dual Action Dock */}
          <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 shrink-0">
            {/* Primary Action Button: Executive Luminous Cyan Pill */}
            <button
              type="button"
              onClick={(e) =>
                openEnquiry("Client Testimonials - Strategic Partnership", e.currentTarget)
              }
              aria-haspopup="dialog"
              className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white font-sans text-sm font-semibold tracking-wide border border-cyan-400/40 shadow-[0_4px_20px_rgba(6,182,212,0.35)] hover:shadow-[0_8px_30px_rgba(6,182,212,0.5)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer whitespace-nowrap"
            >
              {/* Slanted Internal Luminous Sheen Beam */}
              <div
                className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover/btn:translate-x-[250%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
                aria-hidden="true"
              />
              <span className="relative z-10 font-bold">Start a Strategic Partnership</span>
              <ArrowUpRight className="relative z-10 w-4 h-4 text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200 shrink-0" aria-hidden="true" />
            </button>

            {/* Secondary Action: Direct Phone Hotline Capsule */}
            <a
              href="tel:+8801970711632"
              className="group/tel inline-flex items-center justify-center gap-3 px-5 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-cyan-500/50 shadow-2xs hover:shadow-xs active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-[background-color,border-color,box-shadow,transform] duration-200 cursor-pointer"
              aria-label="Direct line: +88 01970 711632"
            >
              <div className="w-8 h-8 rounded-full bg-cyan-950 border border-cyan-700/60 group-hover/tel:bg-cyan-600 text-cyan-300 group-hover/tel:text-white flex items-center justify-center shrink-0 transition-colors duration-200 shadow-2xs">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="text-left">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400 font-semibold leading-tight">
                  Call Anytime 24/7
                </span>
                <span className="block font-mono text-sm font-bold text-white group-hover/tel:text-cyan-300 transition-colors whitespace-nowrap leading-tight">
                  +88 01970 711632
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
