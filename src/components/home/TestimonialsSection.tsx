"use client";

import React from "react";
import { Quote } from "lucide-react";
import { GsapReveal } from "@/components/animation/GsapReveal";

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#faf9f5] border-b border-[#e8e7e1]" id="experience">
      <div className="site-wrap">
        <GsapReveal>
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5c4eb4] font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5c4eb4]" aria-hidden="true" />
            <span>05 / Client Perspectives</span>
          </div>

          <div className="max-w-[760px] mb-12 sm:mb-16">
            <h2 className="font-serif text-[38px] sm:text-[48px] md:text-[54px] leading-[1.08] tracking-[-0.03em] font-normal text-[#18181b] m-0 mb-4 text-balance">
              Relationships built through accountability.
            </h2>
            <p className="font-sans text-[16px] sm:text-[18px] leading-[1.65] text-[#575961] m-0">
              Client perspectives from previously delivered enterprise engagements and technology partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Primary Testimonial: NESCO */}
            <article className="p-8 sm:p-11 rounded-[20px] bg-white border border-[#e8e7e1] shadow-2xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-[8px] bg-[#faf9f5] border border-[#e8e7e1] text-[#5c4eb4] flex items-center justify-center mb-8">
                  <Quote className="w-5 h-5" aria-hidden="true" />
                </div>

                <blockquote className="font-serif text-[22px] sm:text-[26px] leading-[1.4] text-[#18181b] font-normal m-0 mb-8">
                  “Net Bangla Limited successfully designed and developed our complete Data Center Infrastructure.”
                </blockquote>
              </div>

              <div className="pt-5 border-t border-[#f0eee6]">
                <b className="block font-sans text-[15px] font-semibold text-[#18181b]">
                  NESCO, Bogura
                </b>
                <span className="block font-sans text-[13px] text-[#575961] mt-0.5">
                  Data centre design and infrastructure development
                </span>
              </div>
            </article>

            {/* Secondary Testimonial: Sterling BPO */}
            <article className="p-8 sm:p-11 rounded-[20px] bg-white border border-[#e8e7e1] shadow-2xs flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-[8px] bg-[#faf9f5] border border-[#e8e7e1] text-[#0ea5e9] flex items-center justify-center mb-8">
                  <Quote className="w-5 h-5" aria-hidden="true" />
                </div>

                <blockquote className="font-serif text-[22px] sm:text-[26px] leading-[1.4] text-[#18181b] font-normal m-0 mb-8">
                  “We always look forward to work with Net Bangla LTD, as they serve our clients like their own.”
                </blockquote>
              </div>

              <div className="pt-5 border-t border-[#f0eee6]">
                <b className="block font-sans text-[15px] font-semibold text-[#18181b]">
                  Prasad Siriwardena
                </b>
                <span className="block font-sans text-[13px] text-[#575961] mt-0.5">
                  MD, Sterling BPO Solutions Pvt Ltd, Sri Lanka
                </span>
              </div>
            </article>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};
