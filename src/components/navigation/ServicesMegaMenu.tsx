"use client";

import React from "react";
import Link from "next/link";
import {
  Headphones,
  Code2,
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
  Layers,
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
      className="absolute top-full left-0 right-0 bg-white border-t border-[#d8e2eb] border-b border-[#cbd9e2] shadow-[0_24px_55px_rgba(8,28,48,0.18)] z-50 animate-in fade-in slide-in-from-top-1 duration-150"
    >
      <div className="site-wrap">
        <div className="py-8 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8">
          {/* Left Intro Column */}
          <div className="hidden lg:flex flex-col justify-between border-r border-[#e5ecf2] pr-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[2px] font-bold text-[#14628e] mb-3">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Our Capabilities</span>
              </div>
              <h2 className="text-[24px] font-normal leading-[1.22] tracking-[-0.8px] text-[#0f283d] my-3">
                Solutions engineered for enterprise scale.
              </h2>
              <p className="text-[12px] text-[#586d7e] leading-[1.7] mt-3">
                Comprehensive BPO, full-stack software development, AI automation and IT services tailored for government and enterprise clients.
              </p>
            </div>

            <Link
              href="/#services"
              onClick={onClose}
              className="group inline-flex items-center justify-between text-[12px] font-semibold text-[#102b40] hover:text-[#14628e] bg-[#f0f6fa] hover:bg-[#e4eff6] p-3 rounded-[10px] transition-all mt-6 border border-[#d6e3ec]"
            >
              <span>Explore full service portfolio</span>
              <ArrowUpRight
                className="w-4 h-4 text-[#14628e] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Right 4 Pillars Grid (12 Original Services) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {SERVICE_CATEGORIES.map((cat) => {
              const Icon = iconMap[cat.iconName];
              return (
                <div
                  key={cat.id}
                  className="flex flex-col justify-between p-4 rounded-xl border border-[#e5ecf0] bg-[#fafcfd] hover:bg-white hover:border-[#b8d4e5] hover:shadow-[0_4px_16px_rgba(16,43,64,0.06)] transition-all duration-200"
                >
                  <div>
                    {/* Header: Icon + Number */}
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className={`w-9 h-9 rounded-lg bg-gradient-to-br ${cat.accentColor} flex items-center justify-center`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <span className="text-[10px] font-bold text-[#8fa2b1] tracking-wider">
                        {cat.number}
                      </span>
                    </div>

                    {/* Category Title */}
                    <Link
                      href={cat.anchor}
                      onClick={onClose}
                      className="group/title flex items-center justify-between text-[14px] font-semibold text-[#0f283d] hover:text-[#14628e] transition-colors leading-snug"
                    >
                      <span>{cat.title}</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-[#8fa2b1] group-hover/title:text-[#14628e] transition-transform duration-200 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>

                    {/* Description */}
                    <p className="text-[11px] text-[#607484] leading-[1.6] mt-2 mb-3">
                      {cat.description}
                    </p>
                  </div>

                  {/* Sub-Service Links: Original Catalog */}
                  <ul className="list-none pt-2.5 border-t border-[#edf2f6] space-y-1.5 m-0 p-0">
                    {cat.services.map((svc) => (
                      <li key={svc.title}>
                        <Link
                          href={svc.href}
                          onClick={onClose}
                          className="block text-[11px] font-medium text-[#465b6d] hover:text-[#14628e] hover:bg-[#edf5fa] px-2 py-1.5 -mx-2 rounded-md transition-colors leading-snug"
                        >
                          {svc.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
