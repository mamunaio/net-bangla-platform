"use client";

import React from "react";
import { ArrowUpRight, Phone, MapPin } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { GsapReveal } from "@/components/animation/GsapReveal";

export const EnquirySection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="py-20 md:py-28 bg-[#f4f7f9] border-b border-[#d6dfe4]" id="contact">
      <div className="site-wrap">
        <GsapReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Header & Phone */}
            <div className="lg:col-span-5">
              <div className="text-[10px] uppercase tracking-[2.1px] font-semibold text-[#587480] mb-4">
                09 / START A CONVERSATION
              </div>

              <h2 className="text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.12] tracking-[-1.8px] font-normal text-[#102b40] m-0 mb-6">
                Let’s discuss
                <br />
                your next
                <br />
                <em className="font-serif-italic text-[#14628e] not-italic">
                  requirement.
                </em>
              </h2>

              <p className="text-[14px] sm:text-[15px] leading-[1.8] text-[#566776] max-w-[420px] mb-8">
                For outsourcing, technology services, or institutional partnerships, connect directly with our advisory and delivery teams.
              </p>

              <a
                href="tel:+8801970711632"
                className="inline-flex items-center gap-3 text-[18px] sm:text-[20px] font-semibold text-[#102b40] hover:text-[#14628e] transition-colors p-3.5 -ml-3.5 rounded-lg hover:bg-white/80"
              >
                <div className="w-10 h-10 rounded-[10px] bg-white border border-[#d6dfe4] flex items-center justify-center text-[#14628e] shadow-xs">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+880 1970 711632</span>
                <ArrowUpRight className="w-4 h-4 text-[#587480]" />
              </a>
            </div>

            {/* Right Enquiry Panel */}
            <div className="lg:col-span-7 bg-white border border-[#d6dfe4] rounded-[16px] p-8 sm:p-11 shadow-xs">
              <div className="text-[10px] uppercase tracking-[1.5px] font-semibold text-[#14628e] mb-2.5">
                PROJECT CONSULTATION
              </div>

              <h3 className="text-[24px] sm:text-[28px] font-medium leading-[1.3] tracking-[-0.6px] text-[#102b40] m-0 mb-3">
                How can we support your organisation?
              </h3>

              <p className="text-[13px] sm:text-[14px] leading-[1.8] text-[#566776] mb-8">
                Tell us about your project, service requirements, or operational priorities. Our leadership team will review and respond promptly.
              </p>

              <button
                type="button"
                onClick={(e) => openEnquiry("BPO & Contact Center with CRM/CX", e.currentTarget)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 min-h-[48px] px-7 py-3 bg-[#14628e] hover:bg-[#115378] active:translate-y-[1px] text-white text-[13px] font-semibold tracking-[0.1px] rounded-[11px] cursor-pointer mb-8 transition-all shadow-xs hover:shadow-[0_4px_14px_rgba(20,98,142,0.2)]"
              >
                <span>Open enquiry form</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="border-t border-[#e2e8f0] pt-6 flex items-start gap-3 text-[12px] leading-relaxed text-[#566776]">
                <MapPin className="w-4 h-4 text-[#14628e] shrink-0 mt-0.5" />
                <div>
                  <b className="block text-[13px] font-semibold text-[#102b40] mb-1">
                    Dhaka Headquarters
                  </b>
                  <p className="m-0">
                    Level 02 & 03, House 07, Road 11, Block L, Sector 03, Aftabnagar, Dhaka 1212, Bangladesh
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

