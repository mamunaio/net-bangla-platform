import React from "react";

export const ExpertiseBar: React.FC = () => {
  const partners = ["infobip", "Serimag", "elitbuzz", "AllGoVision", "Techshino"];

  return (
    <div className="bg-[#f5f4ee] border-b border-[#e8e7e1] py-6 sm:py-8" id="partners-strip">
      <div className="site-wrap">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-semibold text-[#8c8c93]">
            Collaborative Ecosystem & Technology Affiliations
          </span>
          <div className="flex flex-wrap items-center gap-6 sm:gap-10 text-[#575961] text-[18px] sm:text-[22px] font-sans font-semibold tracking-tight select-none">
            {partners.map((partner) => (
              <span
                key={partner}
                className="hover:text-[#18181b] transition-colors duration-200"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
