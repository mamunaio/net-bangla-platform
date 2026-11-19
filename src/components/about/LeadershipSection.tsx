"use client";

import React from "react";
import Image from "next/image";
import { Mail, PhoneCall, Calendar, Sparkles } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";

interface Executive {
  name: string;
  role: string;
  badge: string;
  image: string;
  paragraphs: string[];
  enquiryTopic: string;
  directEmail: string;
  phone: string;
}

export const LeadershipSection: React.FC = () => {
  const { openEnquiry } = useEnquiry();

  const leaders: Executive[] = [
    {
      name: "Engr. Md Mamunur Rahman",
      role: "Chief Executive Officer (CEO)",
      badge: "Founder & Chief Executive",
      image: "/brand/portrait-01.jpg",
      paragraphs: [
        "Welcome to Net Bangla Limited. Our mission is to empower businesses by delivering world-class BPO and IT solutions that drive growth, efficiency, and innovation. We specialize in Business Process Outsourcing, IT-Enabled Services, Software Solutions, Digital Marketing, Data Analytics, Contact Center Operations, and AI solutions, designed to help organizations across Government, NGO, Finance, Telecom, and Education sectors succeed in a rapidly evolving digital world.",
        "At Net Bangla Limited, we believe in building long-term partnerships based on trust, excellence, and measurable results. Our dedicated team works relentlessly to turn challenges into opportunities and to create solutions that are not only effective but sustainable. Together, we can achieve transformative outcomes that propel your business forward.",
      ],
      enquiryTopic: "Executive Consultation with CEO",
      directEmail: "info@netbanglaltd.com",
      phone: "+88 01970 711632",
    },
    {
      name: "MD Abu Sama",
      role: "Chief Technology Officer (CTO)",
      badge: "Technology Strategist & CTO",
      image: "/brand/portrait-02.png",
      paragraphs: [
        "This is MD Abu Sama. I'm a results-driven professional with a strong background in business development, digital strategy, and technology innovation. Over the past several years, I've helped companies accelerate growth through data-driven decision-making, strategic partnerships, and scalable digital solutions.",
        "As a Business Development Specialist, I focus on identifying market opportunities, building strong client relationships, and leading high-impact initiatives that drive measurable results. In my role as a CTO, I align technology strategies with business goals overseeing innovation, digital transformation, and the integration of advanced systems to enhance operational efficiency and market competitiveness.",
      ],
      enquiryTopic: "Technology Consultation with CTO",
      directEmail: "info@netbanglaltd.com",
      phone: "+88 01970 711632",
    },
  ];

  return (
    <section id="leadership" className="relative w-full py-20 sm:py-28 bg-white text-slate-900 border-b border-[#e8e7e1]">
      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/5 border border-cyan-800/15 text-cyan-900 text-xs font-semibold uppercase tracking-wider mb-4 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
            <span>Executive Governance</span>
          </div>

          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-[-0.03em] leading-tight mb-4">
            Our Valuable Team Members
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Meet the visionary leadership steering Net Bangla Limited's global delivery, ISO-standard operational execution, and sovereign technology engineering.
          </p>
        </div>

        {/* Executive Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {leaders.map((leader, idx) => (
            <article
              key={idx}
              className="group relative rounded-2xl sm:rounded-3xl bg-[#faf9f5] border border-slate-200/90 hover:border-cyan-400 p-6 sm:p-8 lg:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_rgba(6,182,212,0.12)] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Header profile info */}
              <div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 pb-6 border-b border-slate-200 mb-6">
                  {/* Portrait with Glowing Frame */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200 group-hover:border-cyan-500 shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      sizes="120px"
                      priority
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-cyan-100/80 border border-cyan-300 text-[11px] font-semibold text-cyan-900 tracking-wide uppercase mb-2">
                      {leader.badge}
                    </span>
                    <h3 className="font-sans text-xl sm:text-2xl font-bold text-slate-950 tracking-tight leading-snug">
                      {leader.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-cyan-700 mt-1">
                      {leader.role} • <span className="text-slate-600">NetBangla Limited</span>
                    </p>
                  </div>
                </div>

                {/* Biography Paragraphs */}
                <div className="space-y-4 text-slate-700 text-xs sm:text-sm leading-relaxed font-normal">
                  {leader.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-pretty">
                      {p}
                    </p>
                  ))}
                </div>
              </div>

              {/* Action Buttons & Contact Direct */}
              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={(e) => openEnquiry(leader.enquiryTopic, e.currentTarget)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs sm:text-sm tracking-wide shadow-sm hover:shadow-md active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-white" />
                  <span>Contact with Me</span>
                </button>

                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${leader.directEmail}`}
                    title="Send Email"
                    className="p-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors shadow-2xs"
                    aria-label={`Email ${leader.name}`}
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={`tel:${leader.phone.replace(/\s+/g, '')}`}
                    title="Direct Call Desk"
                    className="p-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors shadow-2xs"
                    aria-label={`Call ${leader.name}`}
                  >
                    <PhoneCall className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
