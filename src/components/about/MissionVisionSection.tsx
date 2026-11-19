"use client";

import React from "react";
import { Target, Compass, CheckCircle2, TrendingUp, Users, Trophy, Award } from "lucide-react";

export const MissionVisionSection: React.FC = () => {
  const achievements = [
    {
      icon: TrendingUp,
      value: "352",
      label: "Projects Completed",
      desc: "Delivered for enterprise & public sectors",
    },
    {
      icon: Users,
      value: "120+",
      label: "Happy Customers",
      desc: "Trusted by international & domestic brands",
    },
    {
      icon: Trophy,
      value: "12",
      label: "Awards Received",
      desc: "Industry recognition & service distinctions",
    },
    {
      icon: Award,
      value: "15",
      label: "Years In Service",
      desc: "Continuous operational excellence since 2011",
    },
  ];

  const visionPoints = [
    "To provide innovative, world class, independent and value added BPO, Contact Center, ITeS service and IT System Integration through consulting and integration services that enable clients to improve performance and fulfill their Business needs.",
    "Net Bangla Limited will ensure wide range of solutions and services that fulfill the various needs of business corporations and telecom operators.",
    "To make your life easier and more secure by helping information technology based tools.",
  ];

  return (
    <section className="relative w-full py-20 sm:py-28 bg-[#faf9f5] text-slate-900 border-b border-[#e8e7e1]">
      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-900 text-xs font-semibold uppercase tracking-wider mb-4 shadow-2xs">
            <Target className="w-3.5 h-3.5 text-cyan-600" />
            <span>Strategic Direction</span>
          </div>

          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-[-0.03em] leading-tight mb-4">
            Mission, Vision &amp; Strategic Purpose
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Rooted in operational integrity, human empathy, and technological precision to drive durable outcomes for global organizations.
          </p>
        </div>

        {/* Dual Cards: Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mb-20 sm:mb-28">
          
          {/* Mission Card: Clean Architectural White Card */}
          <article className="group relative rounded-3xl bg-white border border-slate-200/90 hover:border-cyan-400 p-8 sm:p-10 lg:p-12 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(6,182,212,0.12)] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-600 shadow-sm">
                  <Target className="w-7 h-7 text-cyan-600" />
                </div>
                <span className="text-xs uppercase font-bold tracking-widest text-slate-500">
                  PILLAR 01
                </span>
              </div>

              <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6">
                Our Mission
              </h3>

              <p className="font-sans text-base sm:text-lg text-slate-700 leading-relaxed font-normal text-pretty">
                To be a successful information technology based company trusted by its customers for{" "}
                <span className="text-cyan-700 font-semibold">service excellence</span>, caring for its{" "}
                <span className="text-cyan-700 font-semibold">employees</span>, and collaborating with our local and global customers to deliver innovative and value-driven{" "}
                <span className="text-slate-900 font-medium">BPO, Contact Center, ITeS services, and IT System Integration</span>.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-2.5">
              <span className="px-3 py-1 rounded-full bg-slate-100 text-[11.5px] font-medium text-slate-700">
                Service Excellence
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 text-[11.5px] font-medium text-slate-700">
                Employee Care &amp; Culture
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-100 text-[11.5px] font-medium text-slate-700">
                Global Collaboration
              </span>
            </div>
          </article>

          {/* Vision Card: Luminous Ice Blue Card */}
          <article className="group relative rounded-3xl bg-gradient-to-br from-blue-50/60 via-cyan-50/40 to-white border border-cyan-200/90 hover:border-cyan-400 p-8 sm:p-10 lg:p-12 shadow-[0_4px_24px_rgba(2,132,199,0.06)] hover:shadow-[0_16px_40px_rgba(6,182,212,0.14)] transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 rounded-2xl bg-cyan-100 border border-cyan-300 flex items-center justify-center text-cyan-800 shadow-sm">
                  <Compass className="w-7 h-7 text-cyan-800" />
                </div>
                <span className="text-xs uppercase font-bold tracking-widest text-cyan-800">
                  PILLAR 02
                </span>
              </div>

              <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-6">
                Our Vision
              </h3>

              <div className="space-y-4">
                {visionPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                    <p className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-cyan-200/60 flex flex-wrap gap-2.5">
              <span className="px-3 py-1 rounded-full bg-cyan-100/70 border border-cyan-200 text-[11.5px] font-medium text-cyan-900">
                Independent &amp; Value-Added
              </span>
              <span className="px-3 py-1 rounded-full bg-cyan-100/70 border border-cyan-200 text-[11.5px] font-medium text-cyan-900">
                Telecom &amp; Corporate Solutions
              </span>
              <span className="px-3 py-1 rounded-full bg-cyan-100/70 border border-cyan-200 text-[11.5px] font-medium text-cyan-900">
                Digital Security &amp; Ease
              </span>
            </div>
          </article>
        </div>

        {/* Our Trusted Achievements Counter Section */}
        <div className="rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-12 lg:p-14 shadow-sm relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 relative z-10">
            <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-3">
              Our Trusted Achievements
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Measurable milestones achieved through uninterrupted service, sovereign compliance, and strategic client retention.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
            {achievements.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group relative p-6 rounded-2xl bg-[#faf9f5] hover:bg-white border border-slate-200/80 hover:border-cyan-400 text-center transition-all duration-300 hover:-translate-y-1 shadow-2xs hover:shadow-md"
                >
                  <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center mx-auto mb-4 text-cyan-600 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-none mb-2">
                    {item.value}
                  </div>
                  <div className="font-sans text-sm sm:text-base font-bold text-cyan-800 mb-1">
                    {item.label}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-500 leading-tight">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
