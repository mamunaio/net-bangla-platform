"use client";

import React from "react";
import { Landmark, ArrowUpRight } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const SectorsSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  const sectors = [
    {
      num: "02",
      title: "Finance & banking",
      desc: "Operational support, KYC/back-office workflows and secure technology services.",
    },
    {
      num: "03",
      title: "Telecommunications",
      desc: "High-volume customer operations, subscriber support and digital systems.",
    },
    {
      num: "04",
      title: "Healthcare & pharmaceuticals",
      desc: "Business processes, documentation management and information systems.",
    },
    {
      num: "05",
      title: "Education & NGOs",
      desc: "Organizational support, learning platforms and institutional technology solutions.",
    },
    {
      num: "06",
      title: "Commerce & industry",
      desc: "E-commerce architecture, marketing analytics and enterprise intelligence.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#d6dfe4]" id="sectors">
      <div className="site-wrap">
        <GsapReveal>
          <SectionHeading
            label="03 / SECTORS WE SERVE"
            title={
              <>
                Diverse industries.
                <br />
                Proven accountability.
              </>
            }
            description="We deliver multidisciplinary outsourcing, software engineering and operations across specialized operating environments."
          />

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1.3fr] gap-8 lg:gap-12 items-stretch">
            {/* Featured Left Card: Government & Public Sector */}
            <article className="bg-gradient-to-br from-[#0c2a3e] via-[#081e2e] to-[#061824] text-white p-8 sm:p-11 rounded-2xl border border-[#1b4461] shadow-[0_12px_36px_rgba(8,28,48,0.16)] flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#72c5e5] mb-8">
                  <Landmark className="w-7 h-7" aria-hidden="true" />
                </div>

                <span className="text-[10px] uppercase tracking-[2px] text-[#8fc4d7] font-bold block mb-3">
                  FEATURED INSTITUTIONAL SECTOR
                </span>

                <h3 className="text-[30px] sm:text-[36px] font-normal leading-[1.18] tracking-[-1px] text-white m-0 mb-4">
                  Government &<br />Public Sector
                </h3>

                <p className="text-[14px] leading-[1.85] text-[#b8d1df] max-w-[380px] m-0 mb-8">
                  Dedicated business process support, IT-enabled services and secure systems
                  integration engineered for public sector compliance, citizen services and institutional requirements.
                </p>
              </div>

              <div className="pt-6 border-t border-white/15">
                <button
                  type="button"
                  onClick={(e) => openEnquiry("Public sector solutions", e.currentTarget)}
                  className="group w-full inline-flex items-center justify-between min-h-[48px] px-6 py-3 bg-white/10 hover:bg-white/18 text-white text-[13px] font-semibold rounded-[11px] border border-white/20 hover:border-white/35 backdrop-blur-xs transition-all cursor-pointer active:scale-[0.98]"
                >
                  <span>Discuss institutional requirements</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#8fc4d7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>

            {/* Right List of Sectors: Non-clickable items styled as informative cards, not links */}
            <div className="grid grid-cols-1 gap-3.5">
              {sectors.map((sector) => (
                <div
                  key={sector.num}
                  className="p-5 rounded-xl border border-[#e5ecf0] bg-[#fafcfd] flex items-start gap-4"
                >
                  <span className="text-[12px] font-bold text-[#14628e] bg-[#eaf3f8] w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
                    {sector.num}
                  </span>
                  <div>
                    <h4 className="text-[16px] font-semibold text-[#102b40] m-0 mb-1 leading-snug">
                      {sector.title}
                    </h4>
                    <p className="text-[12px] text-[#556977] leading-[1.65] m-0">
                      {sector.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};
