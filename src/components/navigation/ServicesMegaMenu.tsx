"use client";

import React from "react";
import Link from "next/link";
import {
  Headphones,
  Code2,
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
  Phone,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "@/lib/services";

interface ServicesMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const iconMap = {
  Headphones,
  Code2,
  Sparkles,
  ShieldCheck,
};

export const ServicesMegaMenu: React.FC<ServicesMegaMenuProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="services-menu"
      role="region"
      aria-label="Services Navigation"
      className="absolute top-full left-0 right-0 bg-[#fcfbf9]/98 backdrop-blur-md border-t border-[#e8e7e1] border-b border-[#e8e7e1] shadow-[0_24px_50px_rgba(24,24,27,0.08)] z-50 animate-in fade-in slide-in-from-top-1 duration-150"
    >
      <div className="site-wrap py-8">
        {/* 4 Pillars Grid (12 Original Services) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {SERVICE_CATEGORIES.map((cat) => {
            const Icon = iconMap[cat.iconName];
            return (
              <div
                key={cat.id}
                className="p-5 rounded-[12px] border border-[#e8e7e1] bg-white hover:border-[#18181b]/20 hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5c4eb4] font-semibold">
                      {cat.number} / {cat.id.toUpperCase()}
                    </span>
                    <div className="w-7 h-7 rounded-[6px] bg-[#faf9f5] border border-[#e8e7e1] flex items-center justify-center text-[#18181b]">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  <Link
                    href={cat.anchor}
                    onClick={onClose}
                    className="group/title block mb-4"
                  >
                    <h3 className="font-serif text-[18px] font-medium text-[#18181b] group-hover/title:text-[#5c4eb4] transition-colors leading-snug m-0 flex items-center justify-between">
                      <span>{cat.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#8c8c93] group-hover/title:text-[#5c4eb4] transition-transform duration-200 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5" />
                    </h3>
                  </Link>

                  {/* 3 Services */}
                  <ul className="space-y-2 list-none p-0 m-0 border-t border-[#f0eee6] pt-3">
                    {cat.services.map((svc) => (
                      <li key={svc.title}>
                        <Link
                          href={svc.href}
                          onClick={onClose}
                          className="group/svc flex items-start justify-between text-[13px] text-[#575961] hover:text-[#18181b] leading-[1.45] py-1 transition-colors"
                        >
                          <span className="font-sans group-hover/svc:underline underline-offset-2">
                            {svc.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Utility Strip */}
        <div className="mt-6 pt-5 border-t border-[#e8e7e1] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#6b6d76]">
          <div className="flex items-center gap-6">
            <Link
              href="/#services"
              onClick={onClose}
              className="font-medium text-[#18181b] hover:text-[#5c4eb4] transition-colors flex items-center gap-1.5"
            >
              <span>Explore full services catalog</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <span className="hidden sm:inline text-[#d4d2c9]">|</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#8c8c93]">
              12 Enterprise Capabilities
            </span>
          </div>

          <a
            href="tel:+8801970711632"
            className="flex items-center gap-2 font-mono text-[12px] text-[#18181b] hover:text-[#5c4eb4] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#5c4eb4]" />
            <span>Direct Advisory: +880 1970 711632</span>
          </a>
        </div>
      </div>
    </div>
  );
};
