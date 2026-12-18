import React from "react";
import { Button } from "./Button";

interface CtaBandProps {
  title?: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** Kept for older callers; ignored. */
  accentGradient?: string;
}

/** Navy call-to-action card, matching the home page band. */
export function CtaBand({
  title = "Ready to elevate your operations?",
  description = "Schedule an exploratory call with our team in Dhaka, Odense, or Montreal. We provide tailored team structures and transparent delivery SLAs.",
  primaryCta = { label: "Schedule a meeting with us", href: "/contact" },
  secondaryCta = { label: "Download business profile", href: "/business-profile" },
}: CtaBandProps) {
  return (
    <section className="cx-band cx-band-spaced">
      <div className="cx-wrap">
        <div className="cx-band-card">
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div className="cx-band-actions">
            <Button href={primaryCta.href} className="cx-btn-light">{primaryCta.label}</Button>
            <Button variant="ghost" href={secondaryCta.href} className="cx-btn-ghost-light">{secondaryCta.label}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
