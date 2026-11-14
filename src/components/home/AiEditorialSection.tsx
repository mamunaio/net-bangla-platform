"use client";

import React from "react";
import { ArrowUpRight, Cpu, LineChart, Workflow } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { GsapReveal } from "@/components/animation/GsapReveal";

export const AiEditorialSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="py-20 md:py-28 bg-[#091e30] text-white relative overflow-hidden" id="automation">
      {/* Subtle ambient light */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#38bdf8]/10 via-[#6366f1]/5 to-transparent pointer-events-none rounded-full blur-3xl" aria-hidden="true" />

      <div className="site-wrap relative z-10">
        <GsapReveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-start">
            {/* Left Column */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] uppercase tracking-[2px] font-bold text-[#8dcbe5] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" aria-hidden="true" />
                <span>05 / Intelligent Transformation</span>
              </div>

              <h2 className="text-[38px] sm:text-[48px] lg:text-[54px] leading-[1.15] tracking-[-1.8px] font-normal text-white m-0 mb-6">
                Make technology
                <br />
                work harder.{" "}
                <span className="text-[#94e2f7] font-medium">
                  For your business.
                </span>
              </h2>

              <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#b8d1df] max-w-[480px] m-0 mb-8">
                Integrate practical artificial intelligence, advanced data visualization and automated workflow tools into everyday operations to streamline performance and inform decisions.
              </p>

              <button
                type="button"
                onClick={(e) => openEnquiry("AI, data & intelligence", e.currentTarget)}
                className="group inline-flex items-center gap-3 min-h-[48px] px-6 py-3 bg-gradient-to-b from-[#1875ab] to-[#115a85] hover:from-[#1b80bc] hover:to-[#136697] text-white text-[13px] font-semibold rounded-[11px] border border-[#278fcb]/60 shadow-[0_4px_16px_rgba(10,45,70,0.3)] hover:shadow-[0_6px_20px_rgba(10,45,70,0.45)] active:scale-[0.98] transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out cursor-pointer"
              >
                <span>Explore AI-Powered Services</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Right Column: 3 Structured Capabilities */}
            <div className="space-y-4 lg:pt-4">
              <div className="p-5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-[#72c5e5] shrink-0 mt-0.5">
                  <Cpu className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-white m-0 mb-1">
                    AI-Powered Services
                  </h3>
                  <p className="text-[12px] leading-[1.7] text-[#b4cad8] m-0">
                    Applied machine intelligence to enhance customer interactions, process documentation, and streamline repetitive enterprise tasks.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-[#72c5e5] shrink-0 mt-0.5">
                  <LineChart className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-white m-0 mb-1">
                    Data Analytics & BI Reporting
                  </h3>
                  <p className="text-[12px] leading-[1.7] text-[#b4cad8] m-0">
                    Transforming raw operational data into interactive dashboards, KPI visualization, and actionable business intelligence.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl border border-white/15 bg-white/5 backdrop-blur-xs flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-[#72c5e5] shrink-0 mt-0.5">
                  <Workflow className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-white m-0 mb-1">
                    Automated Lead Generation
                  </h3>
                  <p className="text-[12px] leading-[1.7] text-[#b4cad8] m-0">
                    AI-based B2B and B2C prospect identification, data enrichment, and outreach workflows for scalable commercial growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};
