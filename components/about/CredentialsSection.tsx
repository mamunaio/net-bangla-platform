import React from "react";
import Image from "next/image";
import { GsapReveal } from "@/components/animation/GsapReveal";

export const CredentialsSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#12243c] text-white border-b border-[#1c3859]">
      <div className="site-wrap">
        <GsapReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[2.1px] font-bold text-[#97becd] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#78d9db]" />
                <span>Credentials & relationships</span>
              </div>
              <h2 className="text-[32px] sm:text-[40px] md:text-[46px] leading-[1.18] tracking-[-1.5px] font-normal text-white m-0">
                A foundation
                <br />
                of professional commitment.
              </h2>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-[20px] sm:text-[22px] font-medium text-white m-0 mb-3">
                  BASIS & BACCO
                </h3>
                <p className="text-[14px] sm:text-[15px] leading-[1.8] text-[#a8bbcf] m-0">
                  The supplied company materials include membership certificates from BASIS (Bangladesh Association of Software and Information Services) and BACCO (Bangladesh Association of Contact Center & Outsourcing) for 2025.
                </p>
              </div>

              {/* Logo Cards with Generous Whitespace */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white rounded-sm p-6 flex flex-col items-center justify-between h-[150px]">
                  <div className="relative w-full h-[60px] flex items-center justify-center">
                    <Image
                      src="/brand/basis-logo.jpg"
                      alt="BASIS - Bangladesh Association of Software and Information Services"
                      width={750}
                      height={357}
                      className="max-h-[50px] w-auto max-w-full object-contain"
                    />
                  </div>
                  <span className="block text-[10px] uppercase tracking-[1px] text-[#3e5669] font-semibold text-center border-t border-[#f0f4f7] pt-2 w-full">
                    Software & Information Services
                  </span>
                </div>

                <div className="bg-white rounded-sm p-6 flex flex-col items-center justify-between h-[150px]">
                  <div className="relative w-full h-[60px] flex items-center justify-center">
                    <Image
                      src="/brand/bacco-logo.png"
                      alt="BACCO - Bangladesh Association of Contact Center & Outsourcing"
                      width={300}
                      height={105}
                      className="max-h-[50px] w-auto max-w-full object-contain"
                    />
                  </div>
                  <span className="block text-[10px] uppercase tracking-[1px] text-[#3e5669] font-semibold text-center border-t border-[#f0f4f7] pt-2 w-full">
                    Contact Center & Outsourcing
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-[#8faec2] italic m-0 pt-2">
                These files do not establish current membership validity. Updated documents and current status will be confirmed before publication.
              </p>
            </div>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
};

