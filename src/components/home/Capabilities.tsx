"use client";

import React, { useCallback } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { bentoCapabilities, BentoCardItem } from "@/content/services";
import { ContactWaves } from "@/components/viz/ContactWaves";
import { LeadFunnel } from "@/components/viz/LeadFunnel";
import { SeoGrowth } from "@/components/viz/SeoGrowth";
import { MarketingOrbits } from "@/components/viz/MarketingOrbits";
import { DataGrid } from "@/components/viz/DataGrid";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

function renderBentoViz(vizType: string) {
  switch (vizType) {
    case "waves":
      return <ContactWaves className="bv" />;
    case "funnel":
      return <LeadFunnel className="bv" />;
    case "growth":
      return <SeoGrowth className="bv" />;
    case "orbits":
      return <MarketingOrbits className="bv" />;
    case "grid":
      return <DataGrid className="bv" />;
    default:
      return null;
  }
}

function BentoCard({ item }: { item: BentoCardItem }) {
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    },
    []
  );

  const spanClass = item.span === "s4" ? "s4" : "s2";
  const hotClass = item.isFeaturedGradient ? "hot" : "";

  return (
    <Link
      href="#contact"
      onMouseMove={handleMouseMove}
      className={`bc gl ${spanClass} ${hotClass}`}
      style={{ "--c": item.color } as React.CSSProperties}
    >
      {renderBentoViz(item.vizType)}
      <h3 className="display">{item.title}</h3>
      <p>{item.description}</p>
      <div className="bf">
        <div className="tg">
          {item.tags.map((tag) => (
            <i key={tag}>{tag}</i>
          ))}
        </div>
        <span className="ar" aria-hidden="true">
          ↗
        </span>
      </div>
    </Link>
  );
}

export function Capabilities() {
  const { capabilities } = siteConfig;

  return (
    <section id="expertise">
      <div className="w">
        <Reveal>
          <div className="sh">
            <h2 className="t2 display">
              {capabilities.title}
              <br />
              <span>{capabilities.subtitle}</span>
            </h2>
            <Button variant="ghost" href={capabilities.cta.href}>
              {capabilities.cta.label}
            </Button>
          </div>
        </Reveal>

        <Reveal>
          <div className="bento" id="bento">
            {bentoCapabilities.map((item) => (
              <BentoCard key={item.id} item={item} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
