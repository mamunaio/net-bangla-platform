"use client";

import React from "react";
import Image from "next/image";
import { Landmark } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { Button } from "@/components/ui/Button";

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
    <section className="py-20 sm:py-28 bg-[#faf9f5] border-b border-[#e8e7e1]" id="sectors">
      <div className="site-wrap">
        <GsapReveal>
          {/* Section Eyebrow */}
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5c4eb4] font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5c4eb4]" aria-hidden="true" />
            <span>03 / Sectors We Serve</span>
          </div>

          <div className="max-w-[760px] mb-12 sm:mb-16">
            <h2 className="font-serif text-[38px] sm:text-[48px] md:text-[54px] leading-[1.08] tracking-[-0.03em] font-normal text-[#18181b] m-0 mb-4 text-balance">
              Diverse industries. Proven accountability.
            </h2>
            <p className="font-sans text-[16px] sm:text-[18px] leading-[1.65] text-[#575961] m-0">
              We deliver multidisciplinary outsourcing, software engineering and operations across specialized operating environments.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1.3fr] gap-8 lg:gap-12 items-stretch">
            {/* Featured Left Card: Government & Public Sector (Image-led institutional focus) */}
            <article className="relative overflow-hidden rounded-[20px] bg-[#18181b] text-white p-8 sm:p-10 border border-[#27272a] shadow-xs flex flex-col justify-between">
              {/* Subtle background image crop */}
              <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <Image
                  src="/assets/operations.jpg"
                  alt="Government and public sector infrastructure"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#18181b] via-[#18181b]/90 to-transparent z-0 pointer-events-none" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-[10px] bg-white/10 border border-white/15 flex items-center justify-center text-[#0ea5e9] mb-6">
                  <Landmark className="w-6 h-6" aria-hidden="true" />
                </div>

                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0ea5e9] font-semibold block mb-2.5">
                  FEATURED INSTITUTIONAL SECTOR
                </span>

                <h3 className="font-serif text-[28px] sm:text-[34px] font-normal leading-[1.15] text-white m-0 mb-4">
                  Government &<br />Public Sector
                </h3>

                <p className="font-sans text-[14px] sm:text-[15px] leading-[1.8] text-[#c4c4cc] max-w-[420px] m-0 mb-8">
                  Dedicated business process support, IT-enabled services and secure systems
                  integration engineered for public sector compliance, citizen services and institutional requirements.
                </p>
              </div>

              <div className="relative z-10 pt-6 border-t border-white/15">
                <Button
                  variant="secondary"
                  size="md"
                  className="w-full justify-between"
                  onClick={(e) => openEnquiry("Public sector solutions", e.currentTarget)}
                >
                  Discuss institutional requirements
                </Button>
              </div>
            </article>

            {/* Right List of Sectors: Non-clickable items styled as clean informative cards */}
            <div className="grid grid-cols-1 gap-3.5">
              {sectors.map((sector) => (
                <div
                  key={sector.num}
                  className="p-5 rounded-[14px] border border-[#e8e7e1] bg-white shadow-2xs flex items-start gap-4 hover:border-[#18181b]/20 transition-colors"
                >
                  <span className="font-mono text-[11px] font-bold text-[#5c4eb4] bg-[#faf9f5] border border-[#e8e7e1] w-9 h-9 rounded-[8px] flex items-center justify-center shrink-0">
                    {sector.num}
                  </span>
                  <div>
                    <h4 className="font-sans text-[16px] font-semibold text-[#18181b] m-0 mb-1 leading-snug">
                      {sector.title}
                    </h4>
                    <p className="font-sans text-[13px] text-[#575961] leading-[1.65] m-0">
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
