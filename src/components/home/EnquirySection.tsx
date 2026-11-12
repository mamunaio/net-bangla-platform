"use client";

import React from "react";
import { Phone, MapPin } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { Button } from "@/components/ui/Button";

export const EnquirySection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="py-20 sm:py-28 bg-[#faf9f5] border-b border-[#e8e7e1]" id="contact">
      <div className="site-wrap">
        <GsapReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Header & Direct Telephone (5 cols) */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5c4eb4] font-medium mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5c4eb4]" aria-hidden="true" />
                <span>08 / Start a Conversation</span>
              </div>

              <h2 className="font-serif text-[42px] sm:text-[52px] lg:text-[60px] leading-[1.08] tracking-[-0.03em] font-normal text-[#18181b] m-0 mb-6 text-balance">
                Let’s discuss
                <br />
                your next requirement.
              </h2>

              <p className="font-sans text-[15px] sm:text-[17px] leading-[1.8] text-[#575961] max-w-[440px] mb-8 font-normal">
                For outsourcing, technology services, or institutional partnerships, connect directly with our advisory and delivery teams.
              </p>

              <a
                href="tel:+8801970711632"
                className="inline-flex items-center gap-3.5 text-[18px] sm:text-[20px] font-sans font-semibold text-[#18181b] hover:text-[#5c4eb4] transition-colors p-3.5 -ml-3.5 rounded-[12px] hover:bg-white/80 border border-transparent hover:border-[#e8e7e1]"
              >
                <div className="w-10 h-10 rounded-[8px] bg-white border border-[#e8e7e1] flex items-center justify-center text-[#5c4eb4] shadow-2xs">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+880 1970 711632</span>
              </a>
            </div>

            {/* Right Enquiry Panel (7 cols) */}
            <div className="lg:col-span-7 bg-white border border-[#e8e7e1] rounded-[20px] p-8 sm:p-12 shadow-2xs">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] font-semibold text-[#5c4eb4] block mb-3">
                PROJECT CONSULTATION
              </span>

              <h3 className="font-serif text-[26px] sm:text-[32px] font-normal leading-[1.2] text-[#18181b] m-0 mb-3">
                How can we support your organisation?
              </h3>

              <p className="font-sans text-[14px] sm:text-[15px] leading-[1.75] text-[#575961] mb-8">
                Tell us about your project, service requirements, or operational priorities. Our leadership team will review and respond promptly.
              </p>

              <div className="mb-9">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={(e) => openEnquiry("Business operations", e.currentTarget)}
                >
                  Open enquiry form
                </Button>
              </div>

              <div className="border-t border-[#f0eee6] pt-6 flex items-start gap-3.5 text-[13px] leading-relaxed text-[#575961] font-sans">
                <MapPin className="w-4 h-4 text-[#5c4eb4] shrink-0 mt-0.5" />
                <div>
                  <b className="block font-sans text-[14px] font-semibold text-[#18181b] mb-1">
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
