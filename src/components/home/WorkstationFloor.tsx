import React from "react";
import { siteConfig } from "@/content/site";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";

// Precompute delays for 400 dots (25 cols x 16 rows) so it is 100% hydration safe
const DOT_DELAYS = Array.from({ length: 400 }, (_, i) => {
  const x = i % 25;
  const y = Math.floor(i / 25);
  return Math.hypot(x - 12, (y - 8) * 1.4).toFixed(1);
});

export function WorkstationFloor() {
  const { scale } = siteConfig;

  return (
    <section id="about">
      <div className="w scg">
        {/* Left Column: Assurances */}
        <Reveal>
          <h2 className="t2 display">
            {scale.title} <span>{scale.titleHighlight}</span>
          </h2>
          <ul className="as">
            {scale.assurances.map((item) => (
              <li key={item.title}>
                <h3 className="display">{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Right Column: 400-Dot Floor Visual */}
        <Reveal>
          <GlassCard className="fl">
            <div className="fd" id="fd" aria-hidden="true">
              {DOT_DELAYS.map((delay, index) => (
                <i
                  key={index}
                  style={{ "--d": delay } as React.CSSProperties}
                />
              ))}
            </div>
            <div className="cap">
              <b className="display">{scale.workstations}</b>
              <span>{scale.workstationsCaption}</span>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
