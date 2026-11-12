"use client";

import React from "react";
import {
  Headphones,
  Code2,
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICE_CATEGORIES } from "@/lib/services";

const iconMap = {
  Headphones,
  Code2,
  Sparkles,
  ShieldCheck,
};

export const CapabilitiesPortfolioSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="py-20 md:py-28 bg-[#edf3f6] border-b border-[#d6dfe4]" id="services">
      <div className="site-wrap">
        <GsapReveal>
          <SectionHeading
            label="02 / OUR CAPABILITIES"
            title={
              <>
                Comprehensive services.
                <br />
                Coordinated delivery.
              </>
            }
            description="Our original 12 core services span business process outsourcing, digital software engineering, practical AI solutions, and specialized growth operations."
          />

          {/* 4 Pillars Grid displaying all 12 original services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {SERVICE_CATEGORIES.map((cat) => {
              const Icon = iconMap[cat.iconName];
              const sectionAnchorId = cat.anchor.replace("/#", "");

              return (
                <article
                  key={cat.id}
                  id={sectionAnchorId}
                  tabIndex={-1}
                  className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border border-[#d8e2eb] shadow-[0_4px_20px_rgba(16,43,64,0.04)] hover:shadow-[0_8px_30px_rgba(16,43,64,0.08)] hover:border-[#b4cddc] transition-all duration-200"
                >
                  <div>
                    {/* Header: Icon, Number & Category */}
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.accentColor} flex items-center justify-center`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-bold text-[#8ba0af] tracking-wider">
                        {cat.number}
                      </span>
                    </div>

                    <h3 className="text-[19px] sm:text-[20px] font-semibold text-[#0f283d] leading-snug tracking-[-0.4px] m-0 mb-2">
                      {cat.title}
                    </h3>

                    <p className="text-[12px] text-[#5c7080] leading-[1.65] m-0 mb-6">
                      {cat.description}
                    </p>

                    {/* All 3 Services Listed Clearly */}
                    <div className="pt-4 border-t border-[#edf2f6] space-y-2 mb-6">
                      <span className="text-[9px] uppercase tracking-[1.5px] font-bold text-[#7d93a2] block mb-2">
                        Included Services
                      </span>
                      {cat.services.map((svc) => (
                        <div
                          key={svc.title}
                          className="flex items-start gap-2.5 p-2 rounded-lg bg-[#f8fafc] hover:bg-[#eef5fa] transition-colors border border-[#edf2f6]"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#14628e] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="text-[12px] font-medium text-[#2d4659] leading-snug">
                            {svc.title}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Action */}
                  <div className="pt-4 border-t border-[#edf2f6]">
                    <button
                      type="button"
                      onClick={(e) => openEnquiry(cat.title, e.currentTarget)}
                      className="group w-full inline-flex items-center justify-between py-2 px-3 text-[12px] font-semibold text-[#105680] hover:text-[#0b3c59] bg-[#f0f6fa] hover:bg-[#e2eff7] rounded-lg transition-all cursor-pointer"
                    >
                      <span>Inquire about this area</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Hidden anchor compatibility tag for intelligence */}
          <div id="capability-intelligence" tabIndex={-1} className="sr-only" />
        </GsapReveal>
      </div>
    </section>
  );
};
