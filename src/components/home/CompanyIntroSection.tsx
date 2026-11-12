"use client";

import React from "react";
import Image from "next/image";
import { Compass, Users2, ShieldCheck } from "lucide-react";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { Button } from "@/components/ui/Button";

export const CompanyIntroSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#faf9f5] border-b border-[#e8e7e1]" id="company">
      <div className="site-wrap">
        <GsapReveal>
          {/* Section Eyebrow */}
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5c4eb4] font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5c4eb4]" aria-hidden="true" />
            <span>01 / The Company</span>
          </div>

          {/* Editorial Grid: Text + Image Area */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center mb-16">
            <div>
              <h2 className="font-serif text-[38px] sm:text-[46px] lg:text-[52px] leading-[1.12] tracking-[-0.03em] font-normal text-[#18181b] m-0 mb-6 text-balance">
                A capable partner.
                <br />
                A shared commitment to progress.
              </h2>

              <p className="font-sans text-[18px] sm:text-[20px] leading-[1.5] text-[#18181b] font-medium m-0 mb-5">
                Bringing business, people and technology together.
              </p>

              <p className="font-sans text-[15px] sm:text-[16px] leading-[1.8] text-[#575961] max-w-[560px] m-0 mb-4">
                Net Bangla Limited provides business and technology outsourcing services to
                domestic and international markets. From customer operations to digital
                infrastructure, we help organisations address complex needs with coordinated
                expertise.
              </p>

              <p className="font-sans text-[14px] sm:text-[15px] leading-[1.75] text-[#575961] max-w-[560px] m-0 mb-8">
                Our experience spans government, NGOs, finance, telecom, education, healthcare and
                other business sectors.
              </p>

              <Button variant="secondary" size="md" href="/about">
                Discover Net Bangla
              </Button>
            </div>

            {/* Purposeful Image Area with Neutral Photography */}
            <div className="relative aspect-[16/11] rounded-[18px] overflow-hidden border border-[#e8e7e1] shadow-xs bg-[#18181b]">
              <Image
                src="/assets/operations.jpg"
                alt="Business operations and technology workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center filter brightness-[0.85] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0ea5e9] font-semibold block mb-1">
                  Net Bangla Operations
                </span>
                <p className="font-sans text-[13px] text-white/95 font-medium m-0">
                  Coordinated business process management & systems integration.
                </p>
              </div>
            </div>
          </div>

          {/* Three Concise Supporting Principles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-[#e8e7e1]">
            <div className="p-6 sm:p-7 rounded-[16px] border border-[#e8e7e1] bg-white shadow-2xs">
              <div className="w-10 h-10 rounded-[8px] bg-[#faf9f5] border border-[#e8e7e1] text-[#5c4eb4] flex items-center justify-center mb-4">
                <Compass className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8c8c93] block mb-1.5">
                PRINCIPLE 01
              </span>
              <h3 className="font-sans text-[17px] font-semibold text-[#18181b] m-0 mb-2">
                Business understanding
              </h3>
              <p className="font-sans text-[13px] leading-[1.75] text-[#575961] m-0">
                Solutions shaped around your distinct operational requirements.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-[16px] border border-[#e8e7e1] bg-white shadow-2xs">
              <div className="w-10 h-10 rounded-[8px] bg-[#faf9f5] border border-[#e8e7e1] text-[#0ea5e9] flex items-center justify-center mb-4">
                <Users2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8c8c93] block mb-1.5">
                PRINCIPLE 02
              </span>
              <h3 className="font-sans text-[17px] font-semibold text-[#18181b] m-0 mb-2">
                Integrated expertise
              </h3>
              <p className="font-sans text-[13px] leading-[1.75] text-[#575961] m-0">
                Operations, engineering and specialized management working in unison.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-[16px] border border-[#e8e7e1] bg-white shadow-2xs">
              <div className="w-10 h-10 rounded-[8px] bg-[#faf9f5] border border-[#e8e7e1] text-[#5c4eb4] flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8c8c93] block mb-1.5">
                PRINCIPLE 03
              </span>
              <h3 className="font-sans text-[17px] font-semibold text-[#18181b] m-0 mb-2">
                Long-term relationships
              </h3>
              <p className="font-sans text-[13px] leading-[1.75] text-[#575961] m-0">
                A relentless focus on service excellence, trust and long-term continuity.
              </p>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};
