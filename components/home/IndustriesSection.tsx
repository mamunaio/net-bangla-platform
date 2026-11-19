"use client";

import React from "react";

interface IndustriesSectionProps {
  onSelectIndustry: (industry: string) => void;
}

const INDUSTRIES = [
  { name: "Government & Public", label: "Government &\nPublic", icon: "#i-bank" },
  { name: "Banking & FinTech", label: "Banking &\nFinTech", icon: "#i-finance" },
  { name: "Telecom & Networks", label: "Telecom &\nNetworks", icon: "#i-signal" },
  { name: "Healthcare & Pharma", label: "Healthcare &\nPharma", icon: "#i-cross" },
  { name: "E-commerce & FMCG", label: "E-commerce &\nFMCG", icon: "#i-bag" },
  { name: "Corporate Compliance", label: "Corporate\nCompliance", icon: "#i-shield" },
  { name: "Education & NGOs", label: "Education &\nNGOs", icon: "#i-school" },
  { name: "Multinationals & Tech", label: "Multinationals &\nTech", icon: "#i-layers" },
];

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onSelectIndustry }) => {
  return (
    <section className="section container" id="industries" aria-labelledby="industries-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Sectors we empower</p>
          <h2 id="industries-title">
            Expertise across<br />industries.
          </h2>
        </div>
        <p className="section-intro">
          Connected services for complex, evolving organizations.
        </p>
      </div>

      <div className="industry-grid">
        {INDUSTRIES.map((ind) => (
          <a
            key={ind.name}
            className="industry-card card cursor-pointer"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onSelectIndustry(ind.name);
            }}
          >
            <svg className="icon" aria-hidden="true">
              <use href={ind.icon} />
            </svg>
            <span>
              {ind.label.split("\n").map((part, i, arr) => (
                <React.Fragment key={i}>
                  {part}
                  {i < arr.length - 1 && <br />}
                </React.Fragment>
              ))}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
};
