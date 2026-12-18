import React from "react";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, BreadcrumbItem } from "./Breadcrumbs";
import { Button } from "./Button";

interface PageHeroProps {
  badge?: string;
  /** Kept for older callers; the corporate design uses one accent colour. */
  badgeColor?: string;
  titlePrefix: string;
  titleHighlight?: string;
  titleSuffix?: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** The right-hand column, usually a <HeroPhoto />. */
  visual?: React.ReactNode;
  /** Kept for older callers; ignored. */
  accentColor?: string;
}

/** Opening section of an inner page in the corporate design. */
export function PageHero({
  badge,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  description,
  breadcrumbs,
  primaryCta,
  secondaryCta,
  visual,
}: PageHeroProps) {
  return (
    <section className="cx-hero cx-page-hero">
      <div className={`cx-wrap cx-hero-grid${visual ? "" : " cx-hero-grid-single"}`}>
        <div>
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          {badge && <span className="cx-hero-eyebrow">{badge}</span>}
          <h1>
            {titlePrefix}
            {titleHighlight && <> <em>{titleHighlight}</em></>}
            {titleSuffix && <> {titleSuffix}</>}
          </h1>
          <p className="cx-hero-lead">{description}</p>
          {(primaryCta || secondaryCta) && (
            <div className="cx-hero-actions">
              {primaryCta && (
                <Button variant="white" href={primaryCta.href}>
                  {primaryCta.label}
                  {!primaryCta.label.endsWith("↗") && <ArrowRight aria-hidden="true" />}
                </Button>
              )}
              {secondaryCta && <Button variant="ghost" href={secondaryCta.href}>{secondaryCta.label}</Button>}
            </div>
          )}
        </div>
        {visual && <div className="cx-hero-media">{visual}</div>}
      </div>
    </section>
  );
}
