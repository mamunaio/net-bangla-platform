"use client";

import React from "react";
import Image from "next/image";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { Button } from "@/components/ui/Button";

export const LeadershipPreviewSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#faf9f5] border-b border-[#e8e7e1]" id="leadership">
      <div className="site-wrap">
        <GsapReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Header & Link (5 cols) */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5c4eb4] font-medium mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5c4eb4]" aria-hidden="true" />
                <span>07 / Leadership</span>
              </div>

              <h2 className="font-serif text-[38px] sm:text-[46px] lg:text-[50px] leading-[1.1] tracking-[-0.03em] font-normal text-[#18181b] m-0 mb-6 text-balance">
                People who take
                <br />
                partnership personally.
              </h2>

              <p className="font-sans text-[15px] sm:text-[16px] leading-[1.8] text-[#575961] max-w-[420px] m-0 mb-8">
                Senior leadership engaged directly in operational strategy, service quality, and institutional client partnerships.
              </p>

              <Button variant="secondary" size="md" href="/about#leadership">
                Meet our leadership
              </Button>
            </div>

            {/* Right Leadership Cards (7 cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* CEO Card */}
              <article className="p-6 sm:p-7 rounded-[18px] bg-white border border-[#e8e7e1] shadow-2xs hover:border-[#18181b]/20 transition-[border-color,box-shadow,transform] duration-200 flex flex-col justify-between">
                <div>
                  <div className="relative w-full aspect-[4/5] rounded-[12px] overflow-hidden bg-[#faf9f5] mb-5 border border-[#e8e7e1]">
                    <Image
                      src="/brand/portrait-01.jpg"
                      alt="Engr. Md Mamunur Rahman, Chief Executive Officer"
                      fill
                      sizes="(max-width: 640px) 100vw, 260px"
                      className="object-cover object-top"
                    />
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[#5c4eb4] block mb-1.5">
                    CHIEF EXECUTIVE OFFICER
                  </span>
                  <h3 className="font-sans text-[18px] font-semibold text-[#18181b] m-0 mb-2">
                    Engr. Md Mamunur Rahman
                  </h3>
                  <p className="font-sans text-[13px] leading-[1.7] text-[#575961] m-0">
                    Business leadership, service excellence, and long-term institutional client relationships.
                  </p>
                </div>
              </article>

              {/* CTO Card */}
              <article className="p-6 sm:p-7 rounded-[18px] bg-white border border-[#e8e7e1] shadow-2xs hover:border-[#18181b]/20 transition-[border-color,box-shadow,transform] duration-200 flex flex-col justify-between">
                <div>
                  <div className="relative w-full aspect-[4/5] rounded-[12px] overflow-hidden bg-[#faf9f5] mb-5 border border-[#e8e7e1]">
                    <Image
                      src="/brand/portrait-02.png"
                      alt="MD Abu Sama, Chief Technology Officer"
                      fill
                      sizes="(max-width: 640px) 100vw, 260px"
                      className="object-cover object-top"
                    />
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] font-semibold text-[#5c4eb4] block mb-1.5">
                    CHIEF TECHNOLOGY OFFICER
                  </span>
                  <h3 className="font-sans text-[18px] font-semibold text-[#18181b] m-0 mb-2">
                    MD Abu Sama
                  </h3>
                  <p className="font-sans text-[13px] leading-[1.7] text-[#575961] m-0">
                    Technology strategy, digital transformation, and scalable software architecture.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};
