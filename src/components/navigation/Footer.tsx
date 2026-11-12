import React from "react";
import Link from "next/link";
import Image from "next/image";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0d293d] text-[#e0eaf1] pt-16 pb-10 border-t border-[#173e5b]">
      <div className="site-wrap">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 text-[12px] leading-[1.9]">
          {/* Column 1: Brand & tagline */}
          <div>
            <Link
              href="/"
              className="inline-block mb-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#236e92] rounded-md"
              aria-label="Net Bangla Limited home"
            >
              {/* Restrained light background behind original logo for pristine contrast on dark footer */}
              <div className="bg-[#f8fafc] px-3.5 py-2 rounded-md shadow-xs border border-white/20 inline-flex items-center justify-center">
                <Image
                  src="/brand/net-bangla-logo.png"
                  alt="Net Bangla Limited"
                  width={2048}
                  height={722}
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-[#a8bfcd] max-w-[260px] text-[13px] leading-relaxed mt-2">
              People, technology and expertise.
              <br />
              Working together for your business.
            </p>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h4 className="text-[12px] font-semibold text-white uppercase tracking-wider mb-3">
              Explore
            </h4>
            <ul className="space-y-2 list-none p-0 m-0">
              <li>
                <Link
                  href="/about"
                  className="text-[#a8bfcd] hover:text-white transition-colors"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-[#a8bfcd] hover:text-white transition-colors"
                >
                  Our services
                </Link>
              </li>
              <li>
                <Link
                  href="/#automation"
                  className="text-[#a8bfcd] hover:text-white transition-colors"
                >
                  AI automation
                </Link>
              </li>
              <li>
                <Link
                  href="/#sectors"
                  className="text-[#a8bfcd] hover:text-white transition-colors"
                >
                  Sectors we serve
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Presence */}
          <div>
            <h4 className="text-[12px] font-semibold text-white uppercase tracking-wider mb-3">
              Our presence
            </h4>
            <div className="text-[#a8bfcd] space-y-1.5">
              <p className="m-0">Bangladesh</p>
              <p className="m-0">Denmark</p>
              <p className="m-0">Canada</p>
            </div>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-[12px] font-semibold text-white uppercase tracking-wider mb-3">
              Start a conversation
            </h4>
            <a
              href="tel:+8801970711632"
              className="inline-block text-[#a8bfcd] hover:text-white font-medium transition-colors text-[13px] mb-2"
            >
              +880 1970 711632 ↗
            </a>
            <p className="text-[#a8bfcd] m-0 leading-relaxed text-[12px]">
              Level 02 & 03, House 07, Road 11
              <br />
              Block L, Sector 03, Aftabnagar
              <br />
              Dhaka 1212, Bangladesh
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#8ca9b9]">
          <span>© Net Bangla Limited. All rights reserved.</span>
          <span className="text-center sm:text-right">
            BPO & Technology Services · Dhaka, Bangladesh
          </span>
        </div>
      </div>
    </footer>
  );
};

