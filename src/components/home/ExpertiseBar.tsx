import React from "react";

export const ExpertiseBar: React.FC = () => {
  const items = [
    "PUBLIC SECTOR",
    "ENTERPRISE SOLUTIONS",
    "BUSINESS PROCESS OUTSOURCING",
    "DIGITAL TRANSFORMATION",
  ];

  return (
    <div className="bg-[#edf1f3] border-b border-[#d8e0e6] py-5">
      <div className="site-wrap">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center md:text-left text-[9px] sm:text-[10px] tracking-[1.5px] font-bold text-[#102b40]">
          {items.map((item, index) => (
            <span key={index} className="truncate">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

