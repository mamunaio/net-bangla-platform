import React from "react";
import Image from "next/image";
import { GsapReveal } from "@/components/animation/GsapReveal";

export const LeadershipSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#d6dfe4]" id="leadership">
      <div className="site-wrap">
        <GsapReveal>
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[2.1px] font-bold text-[#42617f] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2c8da9]" />
              <span>Our leadership</span>
            </div>
            <h2 className="text-[32px] sm:text-[42px] leading-[1.2] tracking-[-1.5px] font-normal text-[#102b40] m-0">
              The people behind the partnership.
            </h2>
          </div>

          {/* Leadership Profiles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* CEO */}
            <article className="p-8 sm:p-10 border border-[#d6dfe4] bg-white flex flex-col sm:flex-row items-start gap-6 sm:gap-8">
              <div className="relative w-[160px] aspect-[4/5] shrink-0 rounded-md overflow-hidden bg-[#e9eef2] border border-[#d6dfe4]">
                <Image
                  src="/brand/portrait-01.jpg"
                  alt="Engr. Md Mamunur Rahman"
                  fill
                  sizes="160px"
                  priority
                  className="object-cover object-top"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[22px] sm:text-[25px] font-medium text-[#102b40] m-0 mb-1">
                  Engr. Md Mamunur Rahman
                </h3>
                <small className="block text-[11px] font-bold uppercase tracking-[1px] text-[#14628e] mb-3">
                  CHIEF EXECUTIVE OFFICER
                </small>
                <p className="text-[14px] leading-[1.8] text-[#566776] m-0">
                  Focused on empowering businesses through BPO and IT solutions, with an emphasis on trust, innovation and long-term partnerships.
                </p>
              </div>
            </article>

            {/* CTO */}
            <article className="p-8 sm:p-10 border border-[#d6dfe4] bg-white flex flex-col sm:flex-row items-start gap-6 sm:gap-8">
              <div className="relative w-[160px] aspect-[4/5] shrink-0 rounded-md overflow-hidden bg-[#271037] border border-[#d6dfe4] flex items-end justify-center">
                <Image
                  src="/brand/portrait-02.png"
                  alt="MD Abu Sama"
                  fill
                  sizes="160px"
                  priority
                  className="object-contain object-bottom"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-[22px] sm:text-[25px] font-medium text-[#102b40] m-0 mb-1">
                  MD Abu Sama
                </h3>
                <small className="block text-[11px] font-bold uppercase tracking-[1px] text-[#14628e] mb-3">
                  CHIEF TECHNOLOGY OFFICER
                </small>
                <p className="text-[14px] leading-[1.8] text-[#566776] m-0">
                  Connecting technology strategy with business goals through digital transformation, strategic partnerships and scalable solutions.
                </p>
              </div>
            </article>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};

