"use client";

import React, { useRef, useEffect } from "react";
import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { OrbitVisual } from "./OrbitVisual";

export function Hero() {
  const { hero } = siteConfig;
  const sectionRef = useRef<HTMLElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const orb = orbRef.current;
    if (!section || !orb) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (typeof window === "undefined" || !window.matchMedia("(min-width: 981px)").matches) {
        return;
      }
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      orb.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    };

    const handleMouseLeave = () => {
      orb.style.transform = "";
    };

    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section ref={sectionRef} className="hx" id="home-hero">
      <div>
        <h1 className="display">
          {hero.titlePrefix} <em>{hero.titleEmphasis}</em>
        </h1>
        <div className="mb-9 flex flex-col gap-4">
          {hero.description.split("\n\n").map((paragraph) => (
            <p key={paragraph} className="!mb-0">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="ctas">
          <Button variant="white" href={hero.primaryCta.href}>
            {hero.primaryCta.label}
          </Button>
          <Button variant="ghost" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </Button>
        </div>
        <ul className="chips">
          {hero.chips.map((chip) => (
            <li key={chip}>
              <i aria-hidden="true" />
              {chip}
            </li>
          ))}
        </ul>
      </div>

      <OrbitVisual ref={orbRef} />
    </section>
  );
}
