import React from "react";
import { siteConfig } from "@/content/site";
import { GlassCard } from "@/components/ui/GlassCard";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

export function Stats({ heading }: { heading?: string }) {
  const { stats } = siteConfig;

  return (
    <section id="stats" className={heading ? "services-section" : undefined} aria-labelledby={heading ? "stats-heading" : undefined}>
      <div className="w">
        {heading && <h2 id="stats-heading" className="division-heading t2 display">{heading}</h2>}
        <Reveal>
          <GlassCard className="stg" id="st">
            {stats.map((item) => (
              <div key={item.label}>
                <CountUp
                  end={item.value}
                  suffix={item.suffix}
                  className="display"
                />
                <span>{item.label}</span>
              </div>
            ))}
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
