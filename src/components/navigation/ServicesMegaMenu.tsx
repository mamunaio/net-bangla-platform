"use client";

import React from "react";
import Link from "next/link";
import {
  Headphones,
  Code2,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Phone,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "@/lib/services";

interface ServicesMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const iconMap = {
  Headphones,
  Code2,
  Sparkles,
  ShieldCheck,
};

const pillarAccents = [
  {
    bg: "bg-sky-50 text-sky-700 border-sky-200/60",
    badge: "text-sky-700 bg-sky-50/80 border-sky-200/50",
    hoverBullet: "group-hover:bg-sky-600",
  },
  {
    bg: "bg-violet-50 text-violet-700 border-violet-200/60",
    badge: "text-violet-700 bg-violet-50/80 border-violet-200/50",
    hoverBullet: "group-hover:bg-violet-600",
  },
  {
    bg: "bg-indigo-50 text-indigo-700 border-indigo-200/60",
    badge: "text-indigo-700 bg-indigo-50/80 border-indigo-200/50",
    hoverBullet: "group-hover:bg-indigo-600",
  },
  {
    bg: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    badge: "text-emerald-700 bg-emerald-50/80 border-emerald-200/50",
    hoverBullet: "group-hover:bg-emerald-600",
  },
];

export const ServicesMegaMenu: React.FC<ServicesMegaMenuProps> = ({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="services-menu"
      role="region"
      aria-label="Services Navigation"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="pointer-events-auto absolute top-full left-3 right-3 sm:left-6 sm:right-6 lg:left-8 lg:right-8 mt-2.5 max-w-[1300px] mx-auto bg-white/98 backdrop-blur-3xl border border-slate-200/90 rounded-2xl shadow-[0_30px_70px_-15px_rgba(0,0,0,0.18)] z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-slate-900 overflow-hidden before:absolute before:-top-3 before:left-0 before:right-0 before:h-3 before:content-['']"
    >
      {/* 4 Pillars Enterprise Architecture Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100 p-3 sm:p-5">
        {SERVICE_CATEGORIES.map((cat, idx) => {
          const Icon = iconMap[cat.iconName];
          const accent = pillarAccents[idx % pillarAccents.length];

          return (
            <div
              key={cat.id}
              className="flex flex-col justify-between p-3 sm:p-4 hover:bg-slate-50/60 rounded-xl transition-colors duration-150"
            >
              <div>
                {/* Pillar Header with Refined Icon Pill & Monospace Tag */}
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center border shadow-2xs ${accent.bg}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`font-sans text-[11px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border ${accent.badge}`}
                  >
                    {cat.number} / {cat.id.replace("-", " ")}
                  </span>
                </div>

                <h3 className="font-sans text-[15px] font-semibold text-slate-900 tracking-tight leading-snug mb-1">
                  {cat.title}
                </h3>
                <p className="text-[12px] text-slate-500 leading-snug line-clamp-1 mb-3">
                  {cat.description}
                </p>

                {/* 3 Authoritative Services interactive row list */}
                <ul className="space-y-1">
                  {cat.services.map((svc) => (
                    <li key={svc.title}>
                      <Link
                        href={svc.href}
                        onClick={onClose}
                        className="group flex items-start gap-2 p-1.5 rounded-lg hover:bg-slate-100/90 transition-all duration-150"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full bg-slate-300 ${accent.hoverBullet} group-hover:scale-125 transition-all mt-1.5 shrink-0`}
                        />
                        <span className="text-[12.5px] font-medium text-slate-700 group-hover:text-slate-950 transition-colors leading-tight">
                          {svc.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Minimal Pillar Deep-Link Anchor */}
              <Link
                href={cat.anchor}
                onClick={onClose}
                className="mt-4 pt-2.5 border-t border-slate-100/80 inline-flex items-center gap-1 font-sans text-[12px] font-semibold text-slate-500 hover:text-slate-900 transition-colors group"
              >
                <span>Explore pillar</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform text-slate-400 group-hover:text-slate-900" aria-hidden="true" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Enterprise Unified Bottom Banner */}
      <div className="bg-slate-50/90 px-6 py-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px]">
        <div className="flex items-center gap-2 text-slate-600">
          <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
          <span>Enterprise Outsourcing & Architecture:</span>
          <a
            href="tel:+8801970711632"
            className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-cyan-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
          >
            <Phone className="w-3.5 h-3.5 text-cyan-600" aria-hidden="true" />
            <span>+880 1970 711632</span>
          </a>
        </div>

        <Link
          href="/#services"
          onClick={onClose}
          className="inline-flex items-center gap-1 font-sans text-[12px] text-slate-600 hover:text-slate-950 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded"
        >
          <span>View all 12 services in interactive catalog</span>
          <ArrowRight className="w-3.5 h-3.5 text-cyan-600 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};
