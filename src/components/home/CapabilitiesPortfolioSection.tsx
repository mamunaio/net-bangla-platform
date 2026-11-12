"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Headphones,
  Code2,
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
  Layers,
  Phone,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { SERVICE_CATEGORIES } from "@/lib/services";
import { Button } from "@/components/ui/Button";

const iconMap = {
  Headphones,
  Code2,
  Sparkles,
  ShieldCheck,
};

export const CapabilitiesPortfolioSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();
  // Initialize to the exact first category id ("bpo-operations")
  const [activeTab, setActiveTab] = useState(SERVICE_CATEGORIES[0].id);
  const tabListRef = useRef<HTMLDivElement>(null);

  // Sync active tab with URL hash if present
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes("operations")) setActiveTab("bpo-operations");
      else if (hash.includes("engineering")) setActiveTab("digital-engineering");
      else if (hash.includes("ai") || hash.includes("intelligence")) setActiveTab("ai-data-analytics");
      else if (hash.includes("growth") || hash.includes("security")) setActiveTab("growth-marketing-security");
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // Keyboard navigation for tablist (ArrowLeft, ArrowRight, Home, End)
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const tabs = SERVICE_CATEGORIES;
    let nextIndex = index;

    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const nextTab = tabs[nextIndex];
    setActiveTab(nextTab.id);

    const btn = tabListRef.current?.querySelector<HTMLButtonElement>(
      `#tab-${nextTab.id}`
    );
    btn?.focus();
  };

  return (
    <section
      className="py-18 sm:py-24 md:py-28 bg-[#faf9f5] border-b border-[#e8e7e1] relative"
      id="services"
    >
      {/* Anchor targets for cross-route navigation and deep links */}
      <div id="capability-operations" className="scroll-mt-28" />
      <div id="capability-engineering" className="scroll-mt-28" />
      <div id="capability-ai" className="scroll-mt-28" />
      <div id="capability-intelligence" className="scroll-mt-28" />
      <div id="capability-growth" className="scroll-mt-28" />
      <div id="capability-security" className="scroll-mt-28" />
      <div id="automation" className="scroll-mt-28" />

      <div className="site-wrap">
        <GsapReveal>
          {/* Editorial Introduction */}
          <div className="max-w-[780px] mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5c4eb4] font-medium mb-4">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>02 / Core Capabilities</span>
            </div>

            <h2 className="font-serif text-[38px] sm:text-[48px] md:text-[56px] leading-[1.08] tracking-[-0.03em] font-normal text-[#18181b] m-0 mb-4">
              Our Services
            </h2>

            <p className="font-sans text-[16px] sm:text-[18px] leading-[1.65] text-[#575961] m-0">
              Your strategic partner for outsourcing and digital transformation.
            </p>
          </div>

          {/* Category Tabs Header (Desktop & Tablet) */}
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Service Categories"
            className="flex flex-wrap gap-2 sm:gap-3 p-1.5 bg-[#f0eee6] rounded-[12px] border border-[#e4e2d8] mb-8 sm:mb-10"
          >
            {SERVICE_CATEGORIES.map((cat, index) => {
              const isSelected = activeTab === cat.id;
              const Icon = iconMap[cat.iconName];

              return (
                <button
                  key={cat.id}
                  role="tab"
                  id={`tab-${cat.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${cat.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onClick={() => setActiveTab(cat.id)}
                  type="button"
                  className={`flex-1 min-w-[140px] sm:min-w-[170px] flex items-center justify-center gap-2.5 px-3.5 py-3 rounded-[9px] font-mono text-[12px] uppercase tracking-wider font-medium transition-all duration-200 cursor-pointer select-none ${
                    isSelected
                      ? "bg-[#18181b] text-white shadow-xs"
                      : "text-[#575961] hover:text-[#18181b] hover:bg-white/60"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>
                    {cat.number} {cat.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 4 Category Panels (Substantial Split Layout) */}
          {SERVICE_CATEGORIES.map((cat) => {
            const isSelected = activeTab === cat.id;
            const Icon = iconMap[cat.iconName];

            return (
              <div
                key={cat.id}
                role="tabpanel"
                id={`panel-${cat.id}`}
                aria-labelledby={`tab-${cat.id}`}
                className={isSelected ? "block" : "hidden"}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                  {/* Left Column: Substantial Pillar Overview Card (5 cols) */}
                  <div className="lg:col-span-5 p-7 sm:p-9 rounded-[18px] bg-white border border-[#e8e7e1] shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-[10px] bg-[#faf9f5] border border-[#e8e7e1] flex items-center justify-center text-[#5c4eb4]">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-[#5c4eb4] uppercase tracking-widest">
                          Pillar {cat.number}
                        </span>
                      </div>

                      <h3 className="font-serif text-[28px] sm:text-[34px] font-normal leading-[1.14] tracking-[-0.02em] text-[#18181b] m-0 mb-4">
                        {cat.title}
                      </h3>

                      <p className="font-sans text-[14px] sm:text-[15px] leading-[1.75] text-[#575961] m-0 mb-8">
                        {cat.description}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-[#f0eee6] space-y-4">
                      <Button
                        variant="primary"
                        size="md"
                        className="w-full justify-between"
                        onClick={(e) => openEnquiry(cat.services[0].title, e.currentTarget)}
                      >
                        Consult on {cat.title}
                      </Button>

                      <a
                        href="tel:+8801970711632"
                        className="flex items-center gap-2 font-mono text-[11px] text-[#575961] hover:text-[#18181b] transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#5c4eb4]" />
                        <span>Advisory: +880 1970 711632</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Column: 3 Detailed Capability Cards (7 cols) */}
                  <div className="lg:col-span-7 flex flex-col gap-4">
                    {cat.services.map((svc, i) => (
                      <article
                        key={svc.title}
                        className="p-6 sm:p-7 rounded-[16px] bg-white border border-[#e8e7e1] hover:border-[#18181b]/30 shadow-2xs hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8c8c93]">
                              CAPABILITY 0{i + 1}
                            </span>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#5c4eb4]" aria-hidden="true" />
                          </div>

                          <h4 className="font-sans text-[17px] sm:text-[18px] font-semibold text-[#18181b] leading-snug m-0 mb-2.5">
                            {svc.title}
                          </h4>

                          <p className="font-sans text-[13px] sm:text-[14px] leading-[1.7] text-[#575961] m-0 mb-5">
                            {svc.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#f0eee6]">
                          <button
                            type="button"
                            onClick={(e) => openEnquiry(svc.title, e.currentTarget)}
                            className="group/btn inline-flex items-center gap-2 text-[12px] font-medium text-[#18181b] hover:text-[#5c4eb4] transition-colors cursor-pointer"
                          >
                            <span>Enquire about this capability</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#8c8c93] group-hover/btn:text-[#5c4eb4] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Quick Overview Strip: Direct links to all other pillars */}
          <div className="mt-10 pt-6 border-t border-[#e8e7e1] flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#6b6d76]">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#8c8c93]">
              Switch capability focus:
            </span>
            <div className="flex flex-wrap items-center gap-4">
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={`font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                    activeTab === cat.id
                      ? "text-[#5c4eb4] font-semibold underline underline-offset-4"
                      : "text-[#575961] hover:text-[#18181b]"
                  }`}
                >
                  {cat.number} {cat.title}
                </button>
              ))}
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};
