"use client";

import React from "react";

export interface ServiceDetail {
  key: string;
  name: string;
  eyebrow: string;
  description: string;
  items: string[];
  tags: string[];
  icon: string;
  isSpotlight?: boolean;
}

export const SERVICES_MAP: Record<string, ServiceDetail> = {
  cx: {
    key: "cx",
    name: "Contact Center & CX",
    eyebrow: "Explore our expertise",
    description:
      "Connected customer support across voice, live chat, WhatsApp and email, with dedicated teams and structured supervision.",
    items: [
      "Inbound and outbound calling",
      "CRM integration and customer ticketing",
      "Multilingual customer support",
      "Quality monitoring and dedicated supervision",
    ],
    tags: ["Voice", "Chat", "CRM"],
    icon: "#i-headset",
  },
  finance: {
    key: "finance",
    name: "Finance & Accounting",
    eyebrow: "Explore our expertise",
    description:
      "Specialist back-office support to keep financial operations organized, accurate and connected to your business.",
    items: [
      "General ledger and accounts payable / receivable",
      "Payroll and tax filing support",
      "Invoice review and reconciliation",
      "Document verification and data processing",
    ],
    tags: ["Accounts", "Payroll", "Reconciliation"],
    icon: "#i-finance",
  },
  ai: {
    key: "ai",
    name: "AI & Data Intelligence",
    eyebrow: "Explore our expertise",
    description:
      "Turn business data and everyday workflows into useful insights and more connected operations.",
    items: [
      "Business intelligence dashboards and reporting",
      "Data annotation and processing",
      "Workflow automation and intelligent OCR",
      "Custom AI-assisted workflows",
    ],
    tags: ["BI", "Automation", "Data"],
    icon: "#i-nodes",
    isSpotlight: true,
  },
  software: {
    key: "software",
    name: "Software & Cloud",
    eyebrow: "Explore our expertise",
    description:
      "Digital platforms, integrations and infrastructure shaped around the way your business operates.",
    items: [
      "Web applications and business portals",
      "Cloud hosting and infrastructure management",
      "API integrations and connected systems",
      "Monitoring, maintenance and recovery planning",
    ],
    tags: ["Applications", "Cloud", "Integrations"],
    icon: "#i-cloud",
  },
};

interface ExpertiseSectionProps {
  onOpenService: (key: string) => void;
}

export const ExpertiseSection: React.FC<ExpertiseSectionProps> = ({ onOpenService }) => {
  return (
    <section className="section container" id="expertise" aria-labelledby="expertise-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Our expertise</p>
          <h2 id="expertise-title">
            Specialist teams.<br />Connected capabilities.
          </h2>
        </div>
        <a href="#contact" className="button button-soft">
          Find your solution{" "}
          <svg className="icon" aria-hidden="true">
            <use href="#i-arrow" />
          </svg>
        </a>
      </div>

      <div className="service-grid">
        {/* 1. Contact Center & CX */}
        <article className="card service-card">
          <svg className="icon service-icon" aria-hidden="true">
            <use href="#i-headset" />
          </svg>
          <div className="service-copy">
            <h3>Contact Center &amp; CX</h3>
            <p>Omnichannel customer care, inbound and outbound support.</p>
            <div className="card-bottom">
              <div className="tags">
                <span>Voice</span>
                <span>Chat</span>
                <span>CRM</span>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => onOpenService("cx")}
                aria-label="Explore Contact Center and CX"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-next" />
                </svg>
              </button>
            </div>
          </div>
        </article>

        {/* 2. Finance & Accounting */}
        <article className="card service-card">
          <svg className="icon service-icon" aria-hidden="true">
            <use href="#i-finance" />
          </svg>
          <div className="service-copy">
            <h3>Finance &amp; Accounting</h3>
            <p>Accurate back-office support for everyday financial operations.</p>
            <div className="card-bottom">
              <div className="tags">
                <span>Accounts</span>
                <span>Payroll</span>
                <span>Reconciliation</span>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => onOpenService("finance")}
                aria-label="Explore Finance and Accounting"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-next" />
                </svg>
              </button>
            </div>
          </div>
        </article>

        {/* 3. AI & Data Intelligence (Spotlight Card) */}
        <article
          className="card service-card service-spotlight"
          id="ai-automation"
        >
          <svg className="icon service-icon" aria-hidden="true">
            <use href="#i-nodes" />
          </svg>
          <div className="service-copy">
            <h3>AI &amp; Data Intelligence</h3>
            <p>Analytics, automation and connected workflows.</p>
            <div className="card-bottom">
              <div className="tags">
                <span>BI</span>
                <span>Automation</span>
                <span>Data</span>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => onOpenService("ai")}
                aria-label="Explore AI and Data Intelligence"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-next" />
                </svg>
              </button>
            </div>
          </div>
        </article>

        {/* 4. Software & Cloud */}
        <article className="card service-card">
          <svg className="icon service-icon" aria-hidden="true">
            <use href="#i-cloud" />
          </svg>
          <div className="service-copy">
            <h3>Software &amp; Cloud</h3>
            <p>Digital platforms and infrastructure built around your operations.</p>
            <div className="card-bottom">
              <div className="tags">
                <span>Applications</span>
                <span>Cloud</span>
                <span>Integrations</span>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => onOpenService("software")}
                aria-label="Explore Software and Cloud"
              >
                <svg className="icon" aria-hidden="true">
                  <use href="#i-next" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
