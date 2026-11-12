"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Users2, ShieldCheck } from "lucide-react";
import { GsapReveal } from "@/components/animation/GsapReveal";

export const CompanyIntroSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#d6dfe4]" id="company">
      <div className="site-wrap">
        <GsapReveal>
          {/* Section Kicker */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f0f5f9] border border-[#d6e3ec] text-[10px] uppercase tracking-[2px] font-bold text-[#14628e] mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#14628e]" aria-hidden="true" />
            <span>01 / The Company</span>
          </div>

          {/* Editorial Grid: Text + Image Area */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center mb-16">
            <div>
              <h2 className="text-[34px] sm:text-[44px] lg:text-[48px] leading-[1.15] tracking-[-1.6px] font-normal text-[#102b40] m-0 mb-6">
                A capable partner.
                <br />
                A shared commitment{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#105680] to-[#1d7eb0] font-medium">
                  to progress.
                </span>
              </h2>

              <p className="text-[19px] sm:text-[22px] leading-[1.45] tracking-[-0.4px] text-[#1a3850] font-normal m-0 mb-5">
                Bringing business, people and technology together.
              </p>

              <p className="text-[14px] sm:text-[15px] leading-[1.85] text-[#556979] max-w-[560px] m-0 mb-4">
                Net Bangla Limited provides business and technology outsourcing services to
                domestic and international markets. From customer operations to digital
                infrastructure, we help organisations address complex needs with coordinated
                expertise.
              </p>

              <p className="text-[13px] sm:text-[14px] leading-[1.8] text-[#556979] max-w-[560px] m-0 mb-8">
                Our experience spans government, NGOs, finance, telecom, education, healthcare and
                other business sectors.
              </p>

              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 min-h-[46px] px-6 py-2.5 bg-[#f0f6fa] hover:bg-[#e4eff6] text-[#0f3d5e] text-[13px] font-semibold rounded-[10px] border border-[#cddfe9] transition-all active:scale-[0.98]"
              >
                <span>Discover Net Bangla</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#14628e] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Purposeful Image Area with Placeholder Photography */}
            <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-[#d6dfe4] shadow-[0_8px_30px_rgba(16,43,64,0.06)] bg-[#102b40]">
              <Image
                src="/assets/operations.jpg"
                alt="Business operations and technology workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center filter brightness-[0.8] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07192b]/85 via-[#07192b]/25 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[9px] uppercase tracking-[2px] text-[#8fcce6] font-semibold block mb-1">
                  Net Bangla Operations
                </span>
                <p className="text-[12px] text-white/90 font-medium m-0">
                  Coordinated business process management & systems integration.
                </p>
              </div>
            </div>
          </div>

          {/* Three Core Principles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-[#e2eaf0]">
            <div className="p-6 rounded-xl border border-[#e5ecf0] bg-[#fafcfd]">
              <div className="w-9 h-9 rounded-lg bg-[#eaf4fb] text-[#14628e] flex items-center justify-center mb-4">
                <Compass className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#102b40] m-0 mb-1.5">
                Business understanding
              </h3>
              <p className="text-[12px] leading-[1.75] text-[#566776] m-0">
                Solutions shaped around your distinct operational requirements.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#e5ecf0] bg-[#fafcfd]">
              <div className="w-9 h-9 rounded-lg bg-[#eaf4fb] text-[#14628e] flex items-center justify-center mb-4">
                <Users2 className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#102b40] m-0 mb-1.5">
                Integrated expertise
              </h3>
              <p className="text-[12px] leading-[1.75] text-[#566776] m-0">
                Operations, engineering and specialized management working in unison.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#e5ecf0] bg-[#fafcfd]">
              <div className="w-9 h-9 rounded-lg bg-[#eaf4fb] text-[#14628e] flex items-center justify-center mb-4">
                <ShieldCheck className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#102b40] m-0 mb-1.5">
                Long-term relationships
              </h3>
              <p className="text-[12px] leading-[1.75] text-[#566776] m-0">
                A relentless focus on service excellence, trust and long-term continuity.
              </p>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};
