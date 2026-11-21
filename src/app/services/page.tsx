"use client";

import React, { useState } from "react";
import Link from "next/link";
import { divisionsData } from "@/content/services";
import { PageHero } from "@/components/ui/PageHero";
import { ServicesMatrixViz } from "@/components/viz/ServicesMatrixViz";
import { ContactWaves } from "@/components/viz/ContactWaves";
import { LeadFunnel } from "@/components/viz/LeadFunnel";
import { SeoGrowth } from "@/components/viz/SeoGrowth";
import { MarketingOrbits } from "@/components/viz/MarketingOrbits";
import { DataGrid } from "@/components/viz/DataGrid";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/ui/CtaBand";

function renderDivisionViz(vizType: string) {
  switch (vizType) {
    case "waves":
      return <ContactWaves className="w-[180px] h-[120px]" />;
    case "funnel":
      return <LeadFunnel className="w-[180px] h-[120px]" />;
    case "growth":
      return <SeoGrowth className="w-[180px] h-[120px]" />;
    case "orbits":
      return <MarketingOrbits className="w-[180px] h-[120px]" />;
    case "grid":
      return <DataGrid className="w-[180px] h-[120px]" />;
    default:
      return null;
  }
}

export default function ServicesIndexPage() {
  const [activeDivisionIndex, setActiveDivisionIndex] = useState(0);
  const activeDiv = divisionsData[activeDivisionIndex];

  return (
    <main id="services-page">
      {/* 1. Page Hero */}
      <PageHero
        badge="Enterprise Capabilities"
        badgeColor="#5b7bff"
        titlePrefix="Specialized divisions."
        titleHighlight="Connected delivery."
        description="Explore our five core service divisions and specialized technology capabilities. From 24/7 omnichannel contact centers to predictive AI automation, built around your operating metrics."
        breadcrumbs={[{ label: "Services" }]}
        primaryCta={{ label: "Request custom solution ↗", href: "/sales-enquiry" }}
        secondaryCta={{ label: "View business profile", href: "/business-profile" }}
        visual={<ServicesMatrixViz />}
        accentColor="#5b7bff"
      />

      {/* 2. Full-Width Master-Detail Explorer */}
      <section className="py-20 md:py-28 border-t border-[var(--line)]">
        <div className="w">
          <Reveal>
            <div className="mb-12">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#5b7bff] mb-3 block">
                Integrated Directory
              </span>
              <h2 className="t2 display text-3xl md:text-5xl font-extrabold text-white tracking-[-0.04em]">
                Explore by functional division
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6 items-start">
              {/* Left Column: Division Selector */}
              <div className="flex flex-col gap-2.5">
                {divisionsData.map((div, i) => {
                  const isActive = activeDivisionIndex === i;
                  return (
                    <button
                      key={div.id}
                      type="button"
                      onClick={() => setActiveDivisionIndex(i)}
                      className={`text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                        isActive
                          ? "bg-[rgba(255,255,255,0.08)] border-[rgba(255,255,255,0.2)] shadow-lg"
                          : "bg-[rgba(255,255,255,0.02)] border-[var(--line)] hover:bg-[rgba(255,255,255,0.04)]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className="w-3 h-3 rounded-full transition-all"
                          style={{
                            backgroundColor: div.color,
                            boxShadow: isActive ? `0 0 12px ${div.color}` : "none",
                          }}
                        />
                        <span className="font-display font-bold text-lg md:text-xl text-white">
                          {div.title}
                        </span>
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[rgba(255,255,255,0.06)] text-[var(--muted)] group-hover:text-white">
                        {div.services.length} services
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Active Division Master Detail Pane */}
              <GlassCard
                className="p-8 md:p-12 border-[rgba(255,255,255,0.15)] relative overflow-hidden"
                style={{
                  background: `radial-gradient(500px 300px at 90% 0%, ${activeDiv.color}20, transparent 70%), rgba(255,255,255,0.025)`,
                }}
              >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[rgba(255,255,255,0.08)]">
                  <div>
                    <span
                      className="text-xs font-bold uppercase tracking-wider mb-2 block"
                      style={{ color: activeDiv.color }}
                    >
                      Division Overview
                    </span>
                    <h3 className="display text-3xl md:text-4xl font-extrabold text-white mb-2">
                      {activeDiv.title}
                    </h3>
                    <p className="text-[var(--muted)] text-base md:text-lg max-w-xl">
                      {activeDiv.description}
                    </p>
                  </div>
                  <div
                    className="flex-none p-4 rounded-2xl bg-[#040817]/60 border border-[rgba(255,255,255,0.08)]"
                    style={{ color: activeDiv.color }}
                  >
                    {renderDivisionViz(activeDiv.vizType)}
                  </div>
                </div>

                {/* Sub-services Grid */}
                <div className="pt-8">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="display text-lg font-bold text-white uppercase tracking-wider text-xs">
                      Included Specialized Services
                    </h4>
                    <Link
                      href={`/services/${activeDiv.slug}`}
                      className="text-xs font-semibold flex items-center gap-1.5 transition-colors hover:underline"
                      style={{ color: activeDiv.color }}
                    >
                      View full division page ↗
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeDiv.services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${activeDiv.slug}/${service.slug}`}
                        className="p-5 rounded-2xl bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.05)] transition-all group flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <b className="display font-bold text-base md:text-lg text-white group-hover:text-[#4d6bff] transition-colors">
                              {service.title}
                            </b>
                            <span className="text-sm opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                              ↗
                            </span>
                          </div>
                          <p className="text-xs text-[var(--muted)] leading-relaxed line-clamp-2">
                            {service.tagline}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Additional Specialized Capabilities Bento */}
      <section className="py-20 md:py-28 border-t border-[var(--line)]">
        <div className="w">
          <Reveal>
            <div className="mb-14">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#2ee6c5] mb-3 block">
                Integrated Capabilities
              </span>
              <h2 className="t2 display text-3xl md:text-5xl font-extrabold text-white tracking-[-0.04em]">
                Cross-disciplinary delivery
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal>
              <GlassCard className="p-8 h-full flex flex-col justify-between hover:border-[var(--line)] transition-all">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2ee6c5] mb-2 block">
                    Advanced Capability
                  </span>
                  <h3 className="display text-2xl font-bold text-white mb-3">
                    AI &amp; Data Intelligence
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
                    Autonomous agent workflows, CRM integration, and predictive operational scoring with human-in-the-loop oversight.
                  </p>
                </div>
                <Link
                  href="/ai-automation"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2ee6c5] hover:underline"
                >
                  Explore AI Automation ↗
                </Link>
              </GlassCard>
            </Reveal>

            <Reveal>
              <GlassCard className="p-8 h-full flex flex-col justify-between hover:border-[var(--line)] transition-all">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#ff6f9f] mb-2 block">
                    Back-Office Backbone
                  </span>
                  <h3 className="display text-2xl font-bold text-white mb-3">
                    Finance &amp; Accounting (F&amp;A)
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
                    GAAP/IFRS compliant bookkeeping, automated reconciliations, invoice auditing, and payroll management inside your ERP.
                  </p>
                </div>
                <Link
                  href="/services/data-back-office/finance-accounting"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff6f9f] hover:underline"
                >
                  View F&amp;A Details ↗
                </Link>
              </GlassCard>
            </Reveal>

            <Reveal>
              <GlassCard className="p-8 h-full flex flex-col justify-between hover:border-[var(--line)] transition-all">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4d6bff] mb-2 block">
                    Digital Platforms
                  </span>
                  <h3 className="display text-2xl font-bold text-white mb-3">
                    Software &amp; Cloud Systems
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
                    Custom web applications, API integrations, ETL data connectors, and high-availability cloud infrastructure management.
                  </p>
                </div>
                <Link
                  href="/sales-enquiry"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4d6bff] hover:underline"
                >
                  Discuss Engineering Scope ↗
                </Link>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Next Step CTA */}
      <CtaBand
        title="Need a tailored multi-division scope?"
        description="Our solution architects build custom blended operational pods combining contact center agents, data analysts, and automated pipelines under one unified contract."
        primaryCta={{ label: "Start your custom enquiry ↗", href: "/sales-enquiry" }}
        secondaryCta={{ label: "Schedule exploratory call", href: "/contact" }}
      />
    </main>
  );
}
