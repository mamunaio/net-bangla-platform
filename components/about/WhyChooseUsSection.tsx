"use client";

import React from "react";
import Image from "next/image";
import { Phone, Calendar, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

export const WhyChooseUsSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  const benefits = [
    "Zero Operational Downtime SLA",
    "ISO-Aligned Data & Supervisory Controls",
    "Dedicated Account & QA Lead",
    "Transparent Real-Time KPI Reporting",
  ];

  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#faf9f5] text-slate-900 border-b border-[#e8e7e1] overflow-hidden">
      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Office Photo Collage */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              {/* Tall Main Photo */}
              <div className="relative h-[340px] sm:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 shadow-lg group">
                <Image
                  src="/why-choose-us/office-workspace.jpg"
                  alt="Net Bangla Modern Operations Floor"
                  fill
                  sizes="(max-width: 768px) 50vw, 320px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-white/95 border border-slate-200 text-[11px] font-bold text-cyan-900 shadow-sm">
                    Dhaka Operations Hub
                  </span>
                </div>
              </div>

              {/* Two Stacked Photos */}
              <div className="flex flex-col gap-4">
                <div className="relative h-[162px] sm:h-[202px] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 shadow-md group">
                  <Image
                    src="/why-choose-us/business-meeting.jpg"
                    alt="Executive Client Advisory Consultation"
                    fill
                    sizes="(max-width: 768px) 50vw, 320px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                </div>

                <div className="relative h-[162px] sm:h-[202px] rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200 shadow-md group">
                  <Image
                    src="/why-choose-us/team-collaboration.jpg"
                    alt="Cross-Functional Technology Engineering Team"
                    fill
                    sizes="(max-width: 768px) 50vw, 320px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            {/* Floating Operations Badge */}
            <div className="absolute -bottom-6 -left-2 sm:bottom-6 sm:-left-6 px-4 py-3 rounded-2xl bg-white/95 border border-slate-200/90 shadow-xl backdrop-blur-md flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
              <div>
                <div className="text-xs font-bold text-slate-900">24/7 Live Shift Active</div>
                <div className="text-[10px] text-slate-500">Carrier-Grade Telephony &amp; BPO</div>
              </div>
            </div>
          </div>

          {/* Right: Pitch & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-900 text-xs font-semibold uppercase tracking-wider shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
              <span>Why Choose Us</span>
            </div>

            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-[-0.03em] leading-tight text-balance">
              Ready To Grow?{" "}
              <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-700 bg-clip-text text-transparent">
                Get Your Proposal Today
              </span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed font-normal text-pretty">
              We thrive to be our partners towards sustainable success through quality. We ensure productivity hence growth of your business in an increasingly challenging environment by successfully integrating cutting-edge technology that delivers robust growth to reach the vision of your business.
            </p>

            {/* Value checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {benefits.map((b, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-slate-800">{b}</span>
                </div>
              ))}
            </div>

            {/* Actions: Meeting Button + Hotline */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={(e) => openEnquiry("Enterprise Growth Proposal", e.currentTarget)}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-white" />
                <span>Schedule a Meeting with Us</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <a
                href="tel:+8801970711632"
                className="inline-flex items-center justify-center sm:justify-start gap-3 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 transition-all shadow-2xs"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-600 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Call Anytime 24/7</div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 tracking-wide font-mono">+88 01970 711632</div>
                </div>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
