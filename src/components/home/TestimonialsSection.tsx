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
    role: "CEO and Co-founder, Essential Outsourcing, Catalonia, Spain",
    category: "bpo",
    tag: "BPO & Contact Center",
    contractScope: "BPO & Dedicated Contact Center Pods",
    quote:
      "Net Bangla Limited is a more cost-effective way to support our business as a Partner than anything we've done before. We have been very pleased with their ethical approach of the team at Net Bangla Limited. Our business has made great progress in all aspects with Net Bangla Limited BPO and its Contact Center services.",
    avatar: "/reviews/marc-zaragoza.png",
    location: "Spain",
  },
  {
    id: "dr-duke-chowdhury",
    name: "Dr. Duke Chowdhury",
    role: "Director, Christian Memorial Hospital, Brahmanbaria",
    category: "infrastructure",
    tag: "Healthcare IT & Safety",
    contractScope: "Hospital IT Infrastructure & Security",
    quote:
      "Net Bangla Limited executed a vital technology upgrade for Christian Memorial Hospital, expertly managing our core IT Infrastructure, Telecom setup, and Safety systems. Their professional and capable team delivered a robust, secure foundation that has significantly improved our long-term operational efficiency.",
    avatar: "/reviews/dr-duke-chowdhury.png",
    location: "Bangladesh",
  },
  {
    id: "robi-parlance",
    name: "ROBI Axiata Limited",
    role: "Telecom Surveys, R&D & Telecom VAS Operations",
    category: "telecom",
    tag: "Telecom Surveys & VAS",
    contractScope: "National Telecom Surveys & VAS Operations",
    quote:
      "The comprehensive support provided by Net Bangla Limited covers our Telecom Surveys, Data Entry, R&D, and VAS Projects. They consistently ensures exceptional data precision and operational excellence for the Parlance Project. We highly recommend Net Bangla Limited for expertly managing diverse telecom services.",
    avatar: "/reviews/robi-parlance-project.png",
    location: "Bangladesh",
  },
  {
    id: "asia-telecom",
    name: "Asia Telecom",
    role: "Data Analysis & Telecom Optimization, Hong Kong",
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
    role: "Manager, Tabrij Trade Link, Bangladesh",
    category: "infrastructure",
    tag: "Enterprise IT Support",
    contractScope: "Managed Digital Infrastructure & Support",
    quote:
      "Net Bangla Limited has been a valuable partner for Tabrij Trade Link. Their professional IT and digital support streamlined our daily operations and significantly improved our business efficiency. We highly recommend their dedicated team for consistently delivering reliable and high-quality solutions.",
    avatar: "/reviews/shamsud-tabrij-shumon.png",
    location: "Bangladesh",
  },
  {
    id: "prasad-siriwardena",
    name: "Prasad Siriwardena",
    role: "MD, Sterling BPO Solutions Pvt Ltd, Sri Lanka",
    category: "bpo",
    tag: "Contact Center & CX",
    contractScope: "24/7 Omnichannel Inbound & Outbound CX",
    quote:
      "We always look forward to work with Net Bangla LTD, as they serve our clients like their own. Client support and satisfaction are synonyms for Net Bangla BPO. Their contact center executives manage the process that no client call goes unattended. They have not just only helped us retain our existing customers, but also helped us win new clients.",
    avatar: "/reviews/prasad-siriwardena.png",
    location: "Sri Lanka",
  },
  {
    id: "nesco-bogura",
    name: "NESCO (Northern Electricity Supply Company)",
    role: "Data Center Design and Development, Bogura",
    category: "infrastructure",
    tag: "Data Center Infrastructure",
    contractScope: "Mission-Critical Data Center Architecture",
    quote:
      "Net Bangla Limited successfully designed and developed our complete Data Center Infrastructure. Their innovative approach and expertise ensured this crucial implementation provides secure and highly efficient digital operations for NESCO, Bogura. We rely on Net Bangla Limited for delivering such robust and foundational infrastructure.",
    avatar: "/reviews/nesco-bogura.png",
    location: "Bangladesh",
  },
];

// Reusable Endorsement Card Component (Zero JSX Duplication)
const TestimonialCard: React.FC<{ item: Testimonial }> = ({ item }) => {
  return (
    <article className="group h-full relative rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-2xs hover:border-cyan-300 hover:shadow-md hover:-translate-y-1 transition-[transform,box-shadow,border-color] duration-200 p-6 sm:p-7 flex flex-col justify-between">
      <div>
        {/* Top Row: Institutional Trust Badge + Domain Tag */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>Verified Client</span>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 shrink-0">
            {item.tag}
          </span>
        </div>

        {/* Quote Watermark Icon */}
        <div className="w-8 h-8 rounded-lg bg-cyan-50 border border-cyan-200/70 text-cyan-700 flex items-center justify-center mb-4 transition-colors">
          <Quote className="w-4 h-4" aria-hidden="true" />
        </div>

        {/* Verbatim Quote Body */}
        <p className="font-sans text-sm leading-[1.7] text-slate-700 font-normal m-0 mb-6 group-hover:text-slate-900 transition-colors">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      {/* Author Profile Footer */}
      <div className="pt-4 border-t border-slate-100 flex items-center gap-3.5 mt-auto">
        {/* Avatar Photo Frame */}
        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-slate-200 bg-slate-100 shrink-0">
          <Image
            src={item.avatar}
            alt={item.name}
            width={48}
            height={48}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Name & Designation */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="font-sans text-sm font-bold text-slate-900 truncate group-hover:text-cyan-800 transition-colors">
              {item.name}
            </span>
          </div>
          <span className="block font-sans text-xs text-slate-600 leading-tight mt-0.5 line-clamp-2">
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

  // Performance: Mutable Refs for Touch gestures (Zero Re-renders during finger dragging)
  const touchStartRef = useRef<number | null>(null);
  const touchEndRef = useRef<number | null>(null);

  // Filtered list
  const filteredTestimonials = activeCategory === "all"
    ? TESTIMONIALS
    : TESTIMONIALS.filter((t) => t.category === activeCategory);

  const totalItems = filteredTestimonials.length;

  // Responsive Breakpoint Listener (Efficient matchMedia instead of unthrottled resize)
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
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  }, [maxIndex]);

  // Touch handlers using refs (Zero 60fps re-renders)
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
      className="py-16 sm:py-24 lg:py-28 bg-[#faf9f5] border-b border-[#e8e7e1]"
      aria-label="Verified Enterprise Endorsements"
    >
      <div className="site-wrap">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-900 font-sans text-xs tracking-wider font-semibold mb-4">
              <span className="w-2 h-2 rounded-full bg-cyan-600 shrink-0" aria-hidden="true" />
              <span>Verified Enterprise Endorsements &bull; Client Perspectives</span>
            </div>

            {/* Authoritative Headline in Solid Corporate Ink */}
            <h2 className="font-sans text-[30px] sm:text-[42px] lg:text-[46px] leading-[1.14] font-bold text-slate-950 tracking-[-0.03em] mb-4 text-balance">
              Proven Operational Excellence:{" "}
              <span className="text-cyan-700">
                What Our Partners Say
              </span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-slate-600 leading-[1.7] text-balance">
              Authentic feedback from enterprise leaders, public sector authorities, and global partners who rely on Net Bangla Limited for mission-critical operations.
            </p>
          </div>

          {/* Controls: View Mode Toggle + Navigation Chevrons */}
          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Toggle Button */}
            <button
              type="button"
              onClick={() => setViewMode(viewMode === "carousel" ? "grid" : "carousel")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 hover:border-cyan-300 text-slate-700 hover:text-cyan-900 font-sans text-xs sm:text-sm font-semibold shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 transition-colors duration-200 cursor-pointer"
              title="Toggle All Reviews View"
            >
              {viewMode === "carousel" ? (
                <>
                  <LayoutGrid className="w-4 h-4 text-cyan-600" aria-hidden="true" />
                  <span>View All ({TESTIMONIALS.length})</span>
                </>
              ) : (
                <>
                  <SlidersHorizontal className="w-4 h-4 text-cyan-600" aria-hidden="true" />
                  <span>Carousel Mode</span>
                </>
              )}
            </button>

            {/* Slider Navigation Arrows (in carousel mode) */}
            {viewMode === "carousel" && (
              <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-white border border-slate-200 shadow-2xs">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={clampedIndex === 0}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:text-cyan-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-colors cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <div className="w-[1px] h-4 bg-slate-200" aria-hidden="true" />
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={clampedIndex >= maxIndex}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:text-cyan-700 hover:bg-slate-100 disabled:opacity-35 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-colors cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 sm:mb-10">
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
              className={`px-4 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${activeCategory === cat.id
                  ? "bg-slate-950 text-white shadow-sm"
                  : "bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200/90 shadow-2xs"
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
            className="relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-3xl"
            onTouchStart={onTouchStartHandler}
            onTouchMove={onTouchMoveHandler}
            onTouchEnd={onTouchEndHandler}
          >
            {/* Sliding Track with Accessible Live Region */}
            <div
              className="flex transition-transform duration-500 ease-out"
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

            {/* Semantic Pagination Dot Indicators */}
            <div
              role="tablist"
              aria-label="Endorsement slides"
              className="flex items-center justify-center gap-2 mt-8 sm:mt-10"
            >
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={clampedIndex === idx}
                  aria-label={`Slide ${idx + 1} of ${maxIndex + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition-[width,background-color] duration-200 cursor-pointer ${clampedIndex === idx
                      ? "w-8 bg-cyan-700"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Bento Grid View of All Endorsements (Zero JSX Duplication) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTestimonials.map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {/* Bottom Executive CTA Strip */}
        <div className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-3xl bg-slate-950 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden border border-slate-800">
          <div className="relative z-10 text-center sm:text-left">
            <span className="text-xs uppercase tracking-wider text-cyan-400 font-semibold block mb-1">
              Ready to Scale Your Enterprise Operations?
            </span>
            <h3 className="font-sans text-lg sm:text-2xl font-bold tracking-tight text-white m-0">
              Join Over 120+ Global Enterprises Partnering with Net Bangla
            </h3>
          </div>

          <button
            type="button"
            onClick={(e) =>
              openEnquiry("Client Testimonials - Partnership Enquiry", e.currentTarget)
            }
            aria-haspopup="dialog"
            className="group relative z-10 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white font-sans text-sm font-semibold tracking-wide shadow-md hover:shadow-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 transition-[transform,box-shadow,background-color] duration-200 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Start a Strategic Partnership</span>
            <ArrowUpRight className="w-4 h-4 text-cyan-200 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
