"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { GsapReveal } from "@/components/animation/GsapReveal";

export const OperationsSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="bg-[#edf3f6] border-b border-[#d6dfe4]" id="approach">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Photo Container */}
        <div className="relative min-h-[360px] sm:min-h-[480px] lg:min-h-[660px] bg-[#102b40] overflow-hidden">
          <Image
            src="/assets/operations.jpg"
            alt="Business operations and technology workspace"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center filter brightness-[0.75] contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07192b]/85 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-10 text-white z-10">
            <span className="text-[10px] tracking-[2px] text-[#8fcce6] font-bold block mb-1">
              OPERATIONAL ENGAGEMENT MODEL
            </span>
            <p className="text-[13px] text-white/90 font-medium m-0">
              Coordinated people, validated processes and dependable technology.
            </p>
          </div>
        </div>

        {/* Right Copy Container */}
        <div className="flex flex-col justify-center px-6 py-14 sm:px-12 sm:py-20 lg:px-16 xl:px-20 bg-white">
          <GsapReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f0f5f9] border border-[#d6e3ec] text-[10px] uppercase tracking-[2px] font-bold text-[#14628e] mb-6 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-[#14628e]" aria-hidden="true" />
              <span>04 / The Way We Work</span>
            </div>

            <h2 className="text-[34px] sm:text-[40px] lg:text-[44px] leading-[1.18] tracking-[-1.4px] font-normal text-[#102b40] m-0 mb-5">
              Built on expertise.
              <br />
              Delivered through
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#105680] to-[#1d7eb0] font-medium">
                partnership.
              </span>
            </h2>

            <p className="text-[14px] leading-[1.85] text-[#566776] max-w-[500px] m-0 mb-8">
              Effective delivery begins with clear communication and structured processes.
              Our engagement model ensures operational alignment, measurable benchmarks and client accountability.
            </p>

            <ol className="list-decimal pl-5 m-0 space-y-6 text-[#102b40] mb-10">
              <li className="pl-2 border-b border-[#e5ecf0] pb-5">
                <b className="text-[15px] font-semibold block text-[#102b40]">
                  Understand the requirement
                </b>
                <span className="block text-[12px] text-[#566776] leading-[1.75] mt-1">
                  Define business goals, scope of work, technical specifications and service level benchmarks.
                </span>
              </li>

              <li className="pl-2 border-b border-[#e5ecf0] pb-5">
                <b className="text-[15px] font-semibold block text-[#102b40]">
                  Shape the solution
                </b>
                <span className="block text-[12px] text-[#566776] leading-[1.75] mt-1">
                  Deploy dedicated talent, configure tooling, establish security protocols and map workflow milestones.
                </span>
              </li>

              <li className="pl-2">
                <b className="text-[15px] font-semibold block text-[#102b40]">
                  Deliver with accountability
                </b>
                <span className="block text-[12px] text-[#566776] leading-[1.75] mt-1">
                  Maintain operational governance, transparent reporting, regular review cadences and continuous improvement.
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={(e) => openEnquiry("Business operations", e.currentTarget)}
              className="group inline-flex items-center gap-3 min-h-[48px] px-6 py-3 bg-gradient-to-b from-[#176fa3] to-[#105680] hover:from-[#1b7db7] hover:to-[#136494] text-white text-[13px] font-semibold rounded-[11px] shadow-[0_2px_8px_rgba(10,45,70,0.22)] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Discuss operational requirements</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </GsapReveal>
        </div>
      </div>
    </section>
  );
};
