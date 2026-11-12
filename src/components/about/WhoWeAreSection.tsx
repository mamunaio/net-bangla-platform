import React from "react";
import { GsapReveal } from "@/components/animation/GsapReveal";

export const WhoWeAreSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#d6dfe4]">
      <div className="site-wrap">
        <GsapReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[2.1px] font-bold text-[#42617f] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2c8da9]" />
                <span>Who we are</span>
              </div>
              <h2 className="text-[32px] sm:text-[40px] md:text-[46px] leading-[1.18] tracking-[-1.5px] font-normal text-[#102b40] m-0">
                Built around your business.
                <br />
                Committed to your future.
              </h2>
            </div>

            <div className="text-[16px] sm:text-[17px] leading-[1.85] text-[#566776] font-light space-y-4">
              <p className="m-0">
                Net Bangla Limited provides business process outsourcing, contact centre operations, finance and accounting, digital marketing, data analytics and IT-enabled services. Our work spans organisations across government, finance, telecom, education, healthcare and more.
              </p>
              <p className="m-0 text-[14px] text-[#566776]">
                By combining operational discipline with agile technical execution, we ensure that every client relationship delivers durable value and clear organizational outcomes.
              </p>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};

