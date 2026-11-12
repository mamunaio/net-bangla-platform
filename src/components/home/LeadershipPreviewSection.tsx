import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GsapReveal } from "@/components/animation/GsapReveal";

export const LeadershipPreviewSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-white border-b border-[#d6dfe4]" id="leadership">
      <div className="site-wrap">
        <GsapReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Header & Link */}
            <div className="lg:col-span-5">
              <div className="text-[10px] uppercase tracking-[2.1px] font-semibold text-[#587480] mb-4">
                08 / LEADERSHIP
              </div>

              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] leading-[1.18] tracking-[-1.5px] font-normal text-[#102b40] m-0 mb-6">
                People who take
                <br />
                partnership personally.
              </h2>

              <p className="text-[14px] leading-[1.8] text-[#566776] max-w-[420px] m-0 mb-8">
                Senior leadership engaged directly in operational strategy, service quality, and institutional client partnerships.
              </p>

              <Link
                href="/about#leadership"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[11px] bg-[#f4f7f9] hover:bg-[#e8eff3] border border-[#d6dfe4] text-[#102b40] hover:text-[#14628e] text-[13px] font-semibold transition-all group"
              >
                <span>Meet our leadership</span>
                <ArrowUpRight className="w-4 h-4 text-[#14628e] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            {/* Right Leadership Articles */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <article className="p-6 sm:p-7 rounded-[14px] bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#cbd5e1] hover:bg-white transition-all shadow-xs">
                <span className="text-[10px] uppercase tracking-[1.5px] font-semibold text-[#14628e] block mb-2">
                  CHIEF EXECUTIVE OFFICER
                </span>
                <h3 className="text-[20px] sm:text-[22px] font-medium tracking-[-0.5px] text-[#102b40] m-0 mb-2.5">
                  Engr. Md Mamunur Rahman
                </h3>
                <p className="text-[13px] leading-[1.75] text-[#566776] m-0">
                  Business leadership, service excellence, and long-term institutional client relationships.
                </p>
              </article>

              <article className="p-6 sm:p-7 rounded-[14px] bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#cbd5e1] hover:bg-white transition-all shadow-xs">
                <span className="text-[10px] uppercase tracking-[1.5px] font-semibold text-[#14628e] block mb-2">
                  CHIEF TECHNOLOGY OFFICER
                </span>
                <h3 className="text-[20px] sm:text-[22px] font-medium tracking-[-0.5px] text-[#102b40] m-0 mb-2.5">
                  MD Abu Sama
                </h3>
                <p className="text-[13px] leading-[1.75] text-[#566776] m-0">
                  Technology strategy, digital transformation, and scalable software architecture.
                </p>
              </article>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};

