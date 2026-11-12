"use client";

import React from "react";
import Image from "next/image";
import { useEnquiry } from "@/context/EnquiryContext";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { Button } from "@/components/ui/Button";

export const OperationsSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="py-20 sm:py-28 bg-[#faf9f5] border-b border-[#e8e7e1]" id="approach">
      <div className="site-wrap">
        <GsapReveal>
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5c4eb4] font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5c4eb4]" aria-hidden="true" />
            <span>04 / Our Approach</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Photo Container (5 cols) */}
            <div className="lg:col-span-5 relative min-h-[380px] sm:min-h-[460px] rounded-[20px] overflow-hidden border border-[#e8e7e1] shadow-xs bg-[#18181b]">
              <Image
                src="/assets/operations.jpg"
                alt="Business operations and technology workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center filter brightness-[0.85] contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#0ea5e9] font-semibold block mb-1">
                  OPERATIONAL ENGAGEMENT MODEL
                </span>
                <p className="font-sans text-[13px] text-white/95 font-medium m-0">
                  Coordinated people, validated processes and dependable technology.
                </p>
              </div>
            </div>

            {/* Right Copy Container (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h2 className="font-serif text-[36px] sm:text-[44px] lg:text-[48px] leading-[1.12] tracking-[-0.03em] font-normal text-[#18181b] m-0 mb-5 text-balance">
                Built on expertise.
                <br />
                Delivered through partnership.
              </h2>

              <p className="font-sans text-[15px] sm:text-[16px] leading-[1.8] text-[#575961] max-w-[540px] m-0 mb-8">
                Effective delivery begins with clear communication and structured processes.
                Our engagement model ensures operational alignment, measurable benchmarks and client accountability.
              </p>

              <ol className="list-decimal pl-5 m-0 space-y-6 text-[#18181b] mb-10 font-sans">
                <li className="pl-2 border-b border-[#e8e7e1] pb-5">
                  <b className="text-[16px] font-semibold block text-[#18181b] mb-1">
                    Understand the requirement
                  </b>
                  <span className="block text-[13px] text-[#575961] leading-[1.7]">
                    Define business goals, scope of work, technical specifications and service level benchmarks.
                  </span>
                </li>

                <li className="pl-2 border-b border-[#e8e7e1] pb-5">
                  <b className="text-[16px] font-semibold block text-[#18181b] mb-1">
                    Shape the solution
                  </b>
                  <span className="block text-[13px] text-[#575961] leading-[1.7]">
                    Deploy dedicated talent, configure tooling, establish security protocols and map workflow milestones.
                  </span>
                </li>

                <li className="pl-2">
                  <b className="text-[16px] font-semibold block text-[#18181b] mb-1">
                    Deliver with accountability
                  </b>
                  <span className="block text-[13px] text-[#575961] leading-[1.7]">
                    Maintain operational governance, transparent reporting, regular review cadences and continuous improvement.
                  </span>
                </li>
              </ol>

              <div>
                <Button
                  variant="primary"
                  size="md"
                  onClick={(e) => openEnquiry("Business operations", e.currentTarget)}
                >
                  Discuss operational requirements
                </Button>
              </div>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};
