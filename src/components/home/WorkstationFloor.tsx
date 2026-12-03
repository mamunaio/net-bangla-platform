import React from "react";
import { siteConfig } from "@/content/site";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";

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

        {/* Right Column: Workstation Floor Visual */}
        <Reveal>
          <GlassCard className="fl">
            <div className="fd" aria-hidden="true" />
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
