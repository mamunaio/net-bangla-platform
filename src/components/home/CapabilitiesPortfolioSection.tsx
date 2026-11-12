"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Headphones,
  Code2,
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
  Layers,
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
  const [activeTab, setActiveTab] = useState("bpo");
  const tabListRef = useRef<HTMLDivElement>(null);

  // Sync active tab with URL hash if present
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes("operations")) setActiveTab("bpo");
      else if (hash.includes("engineering")) setActiveTab("software");
      else if (hash.includes("ai") || hash.includes("intelligence")) setActiveTab("ai");
      else if (hash.includes("growth") || hash.includes("security")) setActiveTab("growth");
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

      <div className="site-wrap">
        <GsapReveal>
          {/* Editorial Introduction */}
          <div className="max-w-[760px] mb-12 sm:mb-16">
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
            className="flex flex-wrap gap-2.5 sm:gap-3 p-1.5 bg-[#f0eee6] rounded-[12px] border border-[#e4e2d8] mb-8 sm:mb-12"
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
                  className={`flex-1 min-w-[140px] sm:min-w-[180px] flex items-center justify-center gap-2.5 px-4 py-3 rounded-[9px] font-mono text-[12px] uppercase tracking-wider font-medium transition-all duration-200 cursor-pointer select-none ${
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

          {/* 4 Category Panels (All 12 Original Services rendered in DOM, active tab shown) */}
          {SERVICE_CATEGORIES.map((cat) => {
            const isSelected = activeTab === cat.id;
            const Icon = iconMap[cat.iconName];

            return (
              <div
                key={cat.id}
                role="tabpanel"
                id={`panel-${cat.id}`}
                aria-labelledby={`tab-${cat.id}`}
                hidden={!isSelected}
                className={isSelected ? "block bg-white rounded-[18px] border border-[#e8e7e1] p-6 sm:p-10 shadow-[0_4px_24px_rgba(24,24,27,0.03)]" : "hidden"}
              >
                {/* Panel Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 mb-8 border-b border-[#f0eee6]">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-[10px] bg-[#faf9f5] border border-[#e8e7e1] flex items-center justify-center text-[#5c4eb4] shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5 mb-1">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5c4eb4] font-semibold">
                          Pillar {cat.number}
                        </span>
                        <span className="text-[#d4d2c9]">·</span>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#8c8c93]">
                          3 Original Services
                        </span>
                      </div>
                      <h3 className="font-serif text-[24px] sm:text-[30px] font-normal text-[#18181b] m-0">
                        {cat.title}
                      </h3>
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    size="md"
                    onClick={(e) => openEnquiry(cat.services[0].title, e.currentTarget)}
                  >
                    Discuss {cat.title}
                  </Button>
                </div>

                {/* 3 Services Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {cat.services.map((svc) => (
                    <article
                      key={svc.title}
                      className="flex flex-col justify-between p-6 rounded-[14px] bg-[#faf9f5] border border-[#e8e7e1] hover:border-[#18181b]/30 hover:bg-white hover:shadow-xs transition-all duration-200"
                    >
                      <div>
                        <span className="inline-block font-mono text-[10px] uppercase tracking-[0.12em] text-[#8c8c93] mb-3">
                          CAPABILITY
                        </span>
                        <h4 className="font-sans text-[16px] sm:text-[17px] font-semibold text-[#18181b] leading-snug m-0 mb-3">
                          {svc.title}
                        </h4>
                        <p className="font-sans text-[13px] leading-[1.7] text-[#575961] m-0 mb-6">
                          {svc.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-[#edebe4]">
                        <button
                          type="button"
                          onClick={(e) => openEnquiry(svc.title, e.currentTarget)}
                          className="group/btn inline-flex items-center gap-1.5 text-[12px] font-medium text-[#18181b] hover:text-[#5c4eb4] transition-colors cursor-pointer"
                        >
                          <span>Enquire about this capability</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#8c8c93] group-hover/btn:text-[#5c4eb4] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Quick Overview Strip: Direct links to all other pillars */}
          <div className="mt-8 pt-6 border-t border-[#e8e7e1] flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#6b6d76]">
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
