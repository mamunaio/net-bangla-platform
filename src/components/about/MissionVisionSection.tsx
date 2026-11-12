import React from "react";
import { GsapReveal } from "@/components/animation/GsapReveal";

export const MissionVisionSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#f5f7fa] border-b border-[#d6dfe4]">
      <div className="site-wrap">
        <GsapReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {/* Mission */}
            <article className="p-8 sm:p-12 border border-[#d6dfe4] bg-white">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[2.1px] font-bold text-[#42617f] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2c8da9]" />
                <span>01 / Our mission</span>
              </div>
              <h2 className="text-[28px] sm:text-[34px] font-normal leading-[1.22] tracking-[-1px] text-[#102b40] m-0 mb-4">
                Expertise you can
                <br />
                build on.
              </h2>
              <p className="text-[14px] sm:text-[15px] leading-[1.85] text-[#566776] m-0">
                Deliver innovative, value-driven BPO, contact centre, IT-enabled services and systems integration through service excellence, care for our people and lasting client relationships.
              </p>
            </article>

            {/* Vision */}
            <article className="p-8 sm:p-12 border border-[#d6dfe4] bg-white">
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[2.1px] font-bold text-[#42617f] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2c8da9]" />
                <span>02 / Our vision</span>
              </div>
              <h2 className="text-[28px] sm:text-[34px] font-normal leading-[1.22] tracking-[-1px] text-[#102b40] m-0 mb-4">
                Technology that opens
                <br />
                new possibilities.
              </h2>
              <p className="text-[14px] sm:text-[15px] leading-[1.85] text-[#566776] m-0">
                Help organisations improve performance through practical technology, consulting and integrated services that respond to their changing business needs.
              </p>
            </article>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};

