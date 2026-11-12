import React from "react";
import { GsapReveal } from "@/components/animation/GsapReveal";

export const AboutHero: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#e7eff3] text-center border-b border-[#d6dfe4]">
      <div className="site-wrap">
        <GsapReveal>
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[2.1px] font-bold text-[#42617f] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2c8da9]" />
            <span>About Net Bangla</span>
          </div>

          <h1 className="text-[40px] sm:text-[54px] md:text-[66px] leading-[1.08] tracking-[-2px] sm:tracking-[-3px] font-normal text-[#102b40] max-w-[840px] mx-auto m-0 mb-6">
            Good partnerships
            <br />
            make <em className="font-serif-italic text-[#217b92] not-italic">progress possible.</em>
          </h1>

          <p className="text-[16px] sm:text-[18px] leading-[1.8] text-[#566776] max-w-[680px] mx-auto m-0 font-light">
            We connect business ambition with people, technology and operational expertise—serving organisations in Bangladesh and international markets.
          </p>
        </GsapReveal>
      </div>
    </section>
  );
};

