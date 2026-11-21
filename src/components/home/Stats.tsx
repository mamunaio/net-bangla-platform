import React from "react";
import { siteConfig } from "@/content/site";
import { GlassCard } from "@/components/ui/GlassCard";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";

export function Stats() {
  const { stats } = siteConfig;

  return (
    <section id="stats">
      <div className="w">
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
