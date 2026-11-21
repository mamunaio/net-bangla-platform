import React from "react";
import { Breadcrumbs, BreadcrumbItem } from "./Breadcrumbs";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

interface PageHeroProps {
  badge?: string;
  badgeColor?: string;
  titlePrefix: string;
  titleHighlight?: string;
  titleSuffix?: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  visual?: React.ReactNode;
  accentColor?: string;
}

export function PageHero({
  badge,
  badgeColor = "#2ee6c5",
  titlePrefix,
  titleHighlight,
  titleSuffix,
  description,
  breadcrumbs,
  primaryCta,
  secondaryCta,
  visual,
  accentColor = "#4d6bff",
}: PageHeroProps) {
  return (
    <section className="relative pt-[140px] pb-16 md:pt-[160px] md:pb-24 overflow-hidden">
      <div className="w">
        {breadcrumbs && (
          <div className="mb-8">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
          <Reveal>
            <div>
              {badge && (
                <div
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--line)] bg-[rgba(255,255,255,0.04)] text-xs font-semibold tracking-wide uppercase text-[#cfd8f5] mb-6"
                >
                  <i
                    className="w-2 h-2 rounded-full inline-block animate-pulse"
                    style={{
                      backgroundColor: badgeColor,
                      boxShadow: `0 0 10px ${badgeColor}`,
                    }}
                    aria-hidden="true"
                  />
                  {badge}
                </div>
              )}

              <h1 className="t2 display text-white text-[clamp(40px,5.8vw,88px)] leading-[0.98] tracking-[-0.05em] font-extrabold mb-6">
                {titlePrefix}{" "}
                {titleHighlight && (
                  <span
                    className="text-transparent bg-clip-text"
                    style={{
                      backgroundImage: `linear-gradient(95deg, #fff, ${accentColor} 50%, #2ee6c5 95%)`,
                    }}
                  >
                    {titleHighlight}
                  </span>
                )}{" "}
                {titleSuffix}
              </h1>

              <p className="text-[var(--muted)] text-lg md:text-xl max-w-[52ch] leading-relaxed mb-8">
                {description}
              </p>

              {(primaryCta || secondaryCta) && (
                <div className="flex flex-wrap gap-3">
                  {primaryCta && (
                    <Button variant="white" href={primaryCta.href}>
                      {primaryCta.label}
                    </Button>
                  )}
                  {secondaryCta && (
                    <Button variant="ghost" href={secondaryCta.href}>
                      {secondaryCta.label}
                    </Button>
                  )}
                </div>
              )}
            </div>
          </Reveal>

          {visual && (
            <Reveal>
              <div className="flex justify-center items-center relative min-h-[300px]">
                {visual}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
