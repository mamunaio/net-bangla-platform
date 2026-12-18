"use client";

import React, { useState, useEffect, useCallback, useId, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig, type TestimonialItem } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

const emptySubscribe = () => () => {};

function TestimonialCard({ item }: { item: TestimonialItem }) {
  const gradientId = useId();
  const rating = item.rating ?? 5;
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mouse-x", `${x}px`);
    el.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="t-card relative flex flex-col justify-between h-full p-8 lg:p-10 rounded-[30px] border border-[rgba(255,255,255,0.10)] bg-[rgba(14,22,52,0.65)] backdrop-blur-[12px] group overflow-hidden cursor-default transition-all duration-400"
    >
      {/* 1. Dynamic Cursor Spotlight (Follows mouse) */}
      <div
        className="t-spotlight pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-0"
        style={{
          background:
            "radial-gradient(550px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(58, 111, 216, 0.18), rgba(127, 178, 217, 0.08) 35%, transparent 70%)",
        }}
      />

      {/* 2. Dynamic Neon Border Glow (Follows mouse along the border) */}
      <div
        className="t-border-glow pointer-events-none absolute -inset-[1px] rounded-[31px] p-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10"
        style={{
          background:
            "radial-gradient(380px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(130, 160, 210, 0.8), rgba(127, 178, 217, 0.45) 30%, transparent 65%)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Inner Content (z-index 1 above spotlight) */}
      <div className="relative z-1">
        {/* Top Row: Quotation Marks & Rating Badge */}
        <div className="flex items-center justify-between mb-6">
          <div className="q-ico w-10 h-8 flex items-center text-[#3a6fd8] transition-all duration-400 group-hover:scale-110 group-hover:drop-shadow-[0_0_14px_rgba(46,230,197,0.7)] group-hover:drop-shadow-[0_0_6px_rgba(77,107,255,0.8)]">
            <svg
              width="36"
              height="28"
              viewBox="0 0 40 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M11.4286 0C5.11543 0 0 5.11543 0 11.4286C0 17.7417 5.11543 22.8571 11.4286 22.8571C12.4457 22.8571 13.4286 22.7086 14.3429 22.4343C13.2 27.6914 8.57143 31.6229 3 32V30.8571C8.83429 29.5657 13.0629 25.04 14.1257 19.3486C15.9314 16.9257 17.1429 13.8857 17.1429 10.5714C17.1429 4.73143 12.4114 0 6.57143 0H11.4286ZM34.2857 0C27.9726 0 22.8571 5.11543 22.8571 11.4286C22.8571 17.7417 27.9726 22.8571 34.2857 22.8571C35.3029 22.8571 36.2857 22.7086 37.2 22.4343C36.0571 27.6914 31.4286 31.6229 25.8571 32V30.8571C31.6914 29.5657 35.92 25.04 36.9829 19.3486C38.7886 16.9257 40 13.8857 40 10.5714C40 4.73143 35.2686 0 29.4286 0H34.2857Z"
                fill={"url(#" + gradientId + ")"}
              />
              <defs>
                <linearGradient
                  id={gradientId}
                  x1="0"
                  y1="0"
                  x2="40"
                  y2="32"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#3a6fd8" />
                  <stop offset="1" stopColor="#7fb2d9" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div
            className="q-rate flex items-center gap-1.5 px-3 py-1 rounded-full bg-[rgba(77,107,255,0.12)] border border-[rgba(77,107,255,0.25)] text-[#8ea7d1] text-xs font-semibold transition-all duration-300 group-hover:bg-[rgba(77,107,255,0.24)] group-hover:border-[rgba(120,150,255,0.55)] group-hover:shadow-[0_0_14px_rgba(77,107,255,0.35)]"
            aria-label={rating + " out of 5 stars"}
          >
            <span className="text-[#e2e8ff] font-bold">{rating.toFixed(1)}</span>
            <span className="text-[#ffb54d] transition-transform duration-300 group-hover:scale-125 group-hover:drop-shadow-[0_0_6px_rgba(255,181,77,0.9)]">
              ★
            </span>
          </div>
        </div>

        {/* Quote Body */}
        <blockquote className="display text-[var(--ink)] text-lg md:text-xl lg:text-[22px] font-semibold leading-relaxed tracking-tight mb-8 transition-colors duration-300 group-hover:text-white">
          {item.quote}
        </blockquote>
      </div>

      {/* Card Footer: Client Details */}
      <footer className="relative z-1 flex items-center gap-4 pt-6 border-t border-[rgba(255,255,255,0.08)] mt-auto transition-colors duration-300 group-hover:border-[rgba(255,255,255,0.14)]">
        <div
          className="av w-12 h-12 rounded-[14px] flex items-center justify-center font-extrabold text-white text-base shadow-[0_4px_16px_rgba(0,0,0,0.3)] shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-[0_6px_20px_rgba(0,0,0,0.4),0_0_16px_rgba(77,107,255,0.4)]"
          style={{
            background:
              item.avatarGradient || "linear-gradient(135deg,#2457c5,#5e9ccb)",
          }}
        >
          {item.initials}
        </div>
        <div className="min-w-0 pr-2">
          <b className="text-white block font-bold text-base md:text-lg leading-tight truncate transition-colors duration-300">
            {item.name}
          </b>
          <small className="text-[#8d9bc6] block text-xs md:text-sm font-medium mt-0.5 truncate transition-colors duration-300 group-hover:text-[#b4c3ee]">
            {item.role}
          </small>
        </div>
        {item.verified && (
          <span className="ver shrink-0 flex items-center gap-1.5 text-xs transition-all duration-300 group-hover:bg-[rgba(46,230,197,0.2)] group-hover:border group-hover:border-[rgba(46,230,197,0.4)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7fb2d9] animate-pulse group-hover:shadow-[0_0_8px_#7fb2d9]" />
            <span className="hidden sm:inline">Verified partner</span>
            <span className="sm:hidden">Verified</span>
          </span>
        )}
      </footer>
    </div>
  );
}

export function Testimonials({
  showReviewsLink = true, additionalItems = [], autoplayDelay = 5000,
}: { showReviewsLink?: boolean; additionalItems?: TestimonialItem[]; autoplayDelay?: number }) {
  const { testimonials } = siteConfig;
  const items = [...testimonials.items, ...additionalItems];
  const total = items.length;

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Repeat the first two cards to wrap the two-card viewport smoothly.
  const displayItems = [...items, ...items.slice(0, 2)];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [canAutoplay, setCanAutoplay] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [animate, setAnimate] = useState(true);
  const [step, setStep] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Active dot index directly matches currentIndex
  const activeDotIndex = currentIndex % total;

  // Calculate pixel step on mount and resize
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateStep = () => {
      const isDesktop = window.innerWidth >= 1024;
      const gap = isDesktop ? 24 : 16;
      const cardWidth = isDesktop ? (el.offsetWidth - 24) / 2 : el.offsetWidth;
      setStep(cardWidth + gap);
    };

    updateStep();
    const ro = new ResizeObserver(updateStep);
    ro.observe(el);

    return () => ro.disconnect();
  }, []);

  const handleNext = useCallback(() => {
    setAnimate(true);
    setCurrentIndex((prev) => Math.min(prev + 1, total));
  }, [total]);

  const handlePrev = useCallback(() => {
    setAnimate(true);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleDotClick = (index: number) => {
    setAnimate(true);
    setCurrentIndex(index);
  };

  useEffect(() => {
    const viewport = containerRef.current;
    if (!viewport) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanAutoplay(!document.hidden && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(viewport);
    update();
    document.addEventListener("visibilitychange", update);
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!isMounted || isPaused || hasFocus || !canAutoplay || !isVisible) return;
    const timer = window.setInterval(handleNext, autoplayDelay);
    return () => window.clearInterval(timer);
  }, [autoplayDelay, canAutoplay, handleNext, hasFocus, isMounted, isPaused, isVisible]);

  // Touch swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX !== null) {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (diff > 40) {
        handleNext();
      } else if (diff < -40) {
        handlePrev();
      }
    }
    setTouchStartX(null);
    setIsPaused(false);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      handlePrev();
    } else if (e.key === "ArrowRight") {
      handleNext();
    }
  };

  return (
    <section
      id="testimonials"
      className="relative py-24 overflow-hidden"
      aria-label="Client Perspectives and Testimonials"
      onFocus={() => setHasFocus(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
      }}
    >
      <div className="w">
        <Reveal>
          {/* Section Header with Eyebrow, Review Button and Carousel Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="chip mb-4 inline-flex items-center gap-2">
                <span className="chip-dot" />
                {testimonials.eyebrow || "CLIENT PERSPECTIVES"}
              </span>
              <h2 className="t2 display text-left">
                {testimonials.title}{" "}
                <span className="bg-gradient-to-r from-[#3a6fd8] via-[#7fb2d9] to-[#8ea7d1] bg-clip-text text-transparent">
                  {testimonials.titleHighlight}
                </span>
              </h2>
            </div>

            {/* Review Button & Slider Navigation */}
            <div className="flex items-center gap-4 shrink-0 self-start md:self-end">
              {showReviewsLink && (
                <Link
                  href="/success-stories"
                  className="gbtn text-sm py-3 px-6 max-sm:!hidden sm:inline-flex items-center gap-2 hover:border-[#3a6fd8] transition-all"
                >
                  <span>View all reviews</span>
                  <span className="text-[#7fb2d9]">↗</span>
                </Link>
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-12 h-12 rounded-full border border-[var(--line)] bg-[var(--glass)] backdrop-blur-md text-[var(--ink)] flex items-center justify-center transition-all duration-300 hover:border-[#3a6fd8] hover:text-white hover:shadow-[0_0_20px_rgba(77,107,255,0.3)] active:scale-95 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-12 h-12 rounded-full border border-[var(--line)] bg-[var(--glass)] backdrop-blur-md text-[var(--ink)] flex items-center justify-center transition-all duration-300 hover:border-[#3a6fd8] hover:text-white hover:shadow-[0_0_20px_rgba(77,107,255,0.3)] active:scale-95 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Carousel Slider Viewport */}
        <Reveal>
          <div
            ref={containerRef}
            className="relative w-full overflow-hidden py-3 -my-3"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => { setTouchStartX(null); setIsPaused(false); }}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials slider"
          >
            {/* Server-render progressive fallback */}
            {!isMounted && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-2">
                {items.slice(0, 2).map((item) => (
                  <TestimonialCard key={`static-${item.name}`} item={item} />
                ))}
              </div>
            )}

            {/* Client interactive track */}
            {isMounted && (
              <div
                className={"flex gap-4 lg:gap-6 select-none py-2 " + (animate ? "transition-transform duration-[650ms] ease-out motion-reduce:duration-[1ms]" : "")}
                onTransitionEnd={(event) => {
                  if (event.target === event.currentTarget && event.propertyName === "transform" && currentIndex === total) {
                    setAnimate(false);
                    setCurrentIndex(0);
                  }
                }}
                style={{
                  transform: step ? `translateX(-${currentIndex * step}px)` : undefined,
                }}
              >
                {displayItems.map((item, idx) => (
                  <div
                    aria-hidden={idx >= total || undefined}
                    key={`${item.name}-${idx}`}
                    className="w-full lg:w-[calc(50%-12px)] shrink-0 flex flex-col"
                  >
                    <TestimonialCard item={item} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {items.map((item, dotIdx) => {
              const isActive = activeDotIndex === dotIdx;
              return (
                <button
                  key={`dot-${item.name}`}
                  type="button"
                  onClick={() => handleDotClick(dotIdx)}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={`Go to testimonial ${dotIdx + 1}: ${item.name}`}
                  className="group grid h-8 w-6 shrink-0 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5eead4]"
                >
                  <span
                    aria-hidden="true"
                    className={isActive
                      ? "h-2.5 w-5 rounded-full bg-[#5eead4]"
                      : "size-2 rounded-full bg-[#8795b8] group-hover:bg-white"}
                  />
                </button>
              );
            })}
          </div>

          {showReviewsLink && (
            <div className="flex sm:hidden justify-center mt-6">
              <Link
                href="/success-stories"
                className="gbtn text-sm py-2.5 px-6 inline-flex items-center gap-2"
              >
                <span>View all reviews</span>
                <span className="text-[#7fb2d9]">↗</span>
              </Link>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
