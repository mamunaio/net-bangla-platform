import React from "react";
import Image from "next/image";
import { siteConfig } from "@/content/site";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

export function IndustriesMarquee() {
  const { industries } = siteConfig;

  return (
    <section className="sc" id="industries">
      <div className="w">
        <Reveal>
          <div className="sh">
            <h2 className="t2 display">
              {industries.title} <span>{industries.titleHighlight}</span>
            </h2>
            <p className="text-[var(--muted)] max-w-[30ch] m-0 text-base">
              {industries.subtitle}
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8">
            {/* Row 1: Left to right */}
            <Marquee id="m1">
              {industries.row1.map((card, i) => (
                <div key={`r1-${card.title}-${i}`} className="ic group">
                  <div className="ic-img">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 250px, 300px"
                      className="object-cover"
                    />
                  </div>
                  <div className="ic-grad" />
                  <div className="ic-content">
                    <span className="ic-tag">{card.tag}</span>
                    <div>
                      <h3 className="ic-title display">{card.title}</h3>
                      <span className="ic-sub">{card.subtitle}</span>
                    </div>
                  </div>
                </div>
              ))}
            </Marquee>

            {/* Row 2: Right to left */}
            <Marquee id="m2" reverse={true} className="mt-4">
              {industries.row2.map((card, i) => (
                <div key={`r2-${card.title}-${i}`} className="ic group">
                  <div className="ic-img">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 250px, 300px"
                      className="object-cover"
                    />
                  </div>
                  <div className="ic-grad" />
                  <div className="ic-content">
                    <span className="ic-tag">{card.tag}</span>
                    <div>
                      <h3 className="ic-title display">{card.title}</h3>
                      <span className="ic-sub">{card.subtitle}</span>
                    </div>
                  </div>
                </div>
              ))}
            </Marquee>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
