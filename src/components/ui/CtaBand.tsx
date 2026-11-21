import React from "react";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

interface CtaBandProps {
  title?: string;
  description?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  accentGradient?: string;
}

export function CtaBand({
  title = "Ready to elevate your operations?",
  description = "Schedule an exploratory call with our team in Dhaka, Odense, or Montreal. We provide tailored team structures and transparent delivery SLAs.",
  primaryCta = {
    label: "Schedule a meeting with us ↗",
    href: "/contact",
  },
  secondaryCta = {
    label: "Download business profile",
    href: "/business-profile",
  },
  accentGradient = "linear-gradient(120deg, #2b4bff, #6a3cff 55%, #12c9b0)",
}: CtaBandProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="w">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[40px] p-10 md:p-16 lg:p-20 text-white shadow-2xl"
            style={{ background: accentGradient }}
          >
            {/* Soft background light orb */}
            <div
              className="absolute -right-24 -top-32 w-[500px] h-[500px] rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(255,255,255,0.25), transparent 65%)",
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-3xl">
              <h2 className="display text-[clamp(34px,4.8vw,68px)] font-extrabold tracking-[-0.045em] leading-[1.02] mb-5">
                {title}
              </h2>
              <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-8 max-w-[50ch]">
                {description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="white" href={primaryCta.href}>
                  {primaryCta.label}
                </Button>
                <Button variant="ghost" href={secondaryCta.href}>
                  {secondaryCta.label}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
