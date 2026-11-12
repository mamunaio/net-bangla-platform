"use client";

import React from "react";
import { Quote } from "lucide-react";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#f8fafc] border-b border-[#d6dfe4]" id="experience">
      <div className="site-wrap">
        <GsapReveal>
          <SectionHeading
            label="06 / CLIENT PERSPECTIVES"
            title={
              <>
                Relationships built
                <br />
                through accountability.
              </>
            }
            description="Client perspectives from previously delivered enterprise engagements and technology partnerships."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Primary Testimonial: NESCO */}
            <article className="p-8 sm:p-10 rounded-2xl bg-white border border-[#d8e2eb] shadow-[0_4px_24px_rgba(16,43,64,0.04)] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#edf5fa] text-[#14628e] flex items-center justify-center mb-6">
                  <Quote className="w-5 h-5" aria-hidden="true" />
                </div>

                <blockquote className="text-[19px] sm:text-[22px] leading-[1.55] text-[#102b40] font-normal m-0 mb-8">
                  “Net Bangla Limited successfully designed and developed our complete Data Center Infrastructure.”
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[#edf2f6]">
                <b className="block text-[14px] font-semibold text-[#102b40]">
                  NESCO, Bogura
                </b>
                <span className="block text-[12px] text-[#566776] mt-0.5">
                  Data centre design and infrastructure development
                </span>
              </div>
            </article>

            {/* Secondary Testimonial: Sterling BPO */}
            <article className="p-8 sm:p-10 rounded-2xl bg-white border border-[#d8e2eb] shadow-[0_4px_24px_rgba(16,43,64,0.04)] flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#edf5fa] text-[#14628e] flex items-center justify-center mb-6">
                  <Quote className="w-5 h-5" aria-hidden="true" />
                </div>

                <blockquote className="text-[19px] sm:text-[22px] leading-[1.55] text-[#102b40] font-normal m-0 mb-8">
                  “We always look forward to work with Net Bangla LTD, as they serve our clients like their own.”
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[#edf2f6]">
                <b className="block text-[14px] font-semibold text-[#102b40]">
                  Prasad Siriwardena
                </b>
                <span className="block text-[12px] text-[#566776] mt-0.5">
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
