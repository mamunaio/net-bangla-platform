import React from "react";
import Link from "next/link";
import Image from "next/image";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#18181b] text-[#e4e4e7] pt-16 pb-12 border-t border-[#27272a]">
      <div className="site-wrap">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 text-[13px] leading-[1.8] font-sans">
          {/* Column 1: Brand & Tagline */}
          <div>
            <Link
              href="/"
              className="inline-block mb-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md"
              aria-label="Net Bangla Limited home"
            >
              {/* Restrained light background behind original logo for pristine contrast */}
              <div className="bg-[#faf9f5] px-3.5 py-2 rounded-[8px] shadow-xs border border-white/20 inline-flex items-center justify-center">
                <Image
                  src="/brand/net-bangla-logo.png"
                  alt="Net Bangla Limited"
                  width={2048}
                  height={722}
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-[#a1a1aa] max-w-[260px] text-[13px] leading-relaxed mt-2">
              People, technology and expertise.
              <br />
              Working together for your business.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <span className="font-mono text-[11px] font-semibold text-white uppercase tracking-wider block mb-4">
              Explore
            </span>
            <ul className="space-y-2 list-none p-0 m-0">
              <li>
                <Link
                  href="/about"
                  className="text-[#a1a1aa] hover:text-white transition-colors"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-[#a1a1aa] hover:text-white transition-colors"
                >
                  Our services
                </Link>
              </li>
              <li>
                <Link
                  href="/#sectors"
                  className="text-[#a1a1aa] hover:text-white transition-colors"
                >
                  Sectors we serve
                </Link>
              </li>
              <li>
                <Link
                  href="/#experience"
                  className="text-[#a1a1aa] hover:text-white transition-colors"
                >
                  Client perspectives
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Presence */}
          <div>
            <span className="font-mono text-[11px] font-semibold text-white uppercase tracking-wider block mb-4">
              Our presence
            </span>
            <div className="text-[#a1a1aa] space-y-1.5">
              <p className="m-0">Bangladesh (Headquarters)</p>
              <p className="m-0">Denmark</p>
              <p className="m-0">Canada</p>
            </div>
          </div>

          {/* Column 4: Contact */}
          <div>
            <span className="font-mono text-[11px] font-semibold text-white uppercase tracking-wider block mb-4">
              Start a conversation
            </span>
            <a
              href="tel:+8801970711632"
              className="inline-block text-[#a1a1aa] hover:text-white font-medium transition-colors text-[13px] mb-2"
            >
              +880 1970 711632 ↗
            </a>
            <p className="text-[#a1a1aa] m-0 leading-relaxed text-[12px]">
              Level 02 & 03, House 07, Road 11
              <br />
              Block L, Sector 03, Aftabnagar
              <br />
              Dhaka 1212, Bangladesh
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-[#27272a] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#71717a]">
          <span>© Net Bangla Limited. All rights reserved.</span>
          <span className="text-center sm:text-right">
            BPO & Technology Services · Dhaka, Bangladesh
          </span>
        </div>
      </div>
    </footer>
  );
};
