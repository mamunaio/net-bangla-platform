import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { siteConfig } from "@/content/site";

/** The text of the home hero that the page editor can change. */
export type HeroText = {
  title: string;
  highlight: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

const { hero, scale } = siteConfig;

export const defaultHeroText: HeroText = {
  title: hero.titlePrefix,
  highlight: hero.titleEmphasis,
  description: hero.description,
  ctaLabel: hero.primaryCta.label,
  ctaHref: hero.primaryCta.href,
};

export function Hero({ content = defaultHeroText }: { content?: HeroText }) {
  // The first paragraph stays above the buttons; the rest follows them so the
  // call to action is visible without scrolling.
  const [lead, ...more] = content.description
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <section className="cx-hero" id="home-hero" aria-labelledby="home-hero-title">
      <div className="cx-wrap cx-hero-grid">
        <div>
          <span className="cx-hero-eyebrow">{hero.eyebrow}</span>
          <h1 id="home-hero-title">
            {content.title}
            {content.highlight && <> <em>{content.highlight}</em></>}
          </h1>
          {lead && <p className="cx-hero-lead">{lead}</p>}
          <div className="cx-hero-actions">
            <Link href={content.ctaHref} className="cx-btn cx-btn-primary">
              {content.ctaLabel}<ArrowRight aria-hidden="true" />
            </Link>
            <Link href={hero.secondaryCta.href} className="cx-btn cx-btn-outline">
              {hero.secondaryCta.label}
            </Link>
          </div>
          {more.map((paragraph, index) => (
            <p key={index} className="cx-hero-more">{paragraph}</p>
          ))}
          <ul className="cx-hero-trust">
            {hero.chips.map((chip) => (
              <li key={chip}><CircleCheck aria-hidden="true" />{chip}</li>
            ))}
          </ul>
        </div>

        <div className="cx-hero-media">
          <div className="cx-hero-photo">
          <Image
            src="/partner-success/cx-workspace.jpg"
            alt="Net Bangla engineers reviewing an automation workflow on screen"
            width={2000}
            height={1333}
            sizes="(max-width: 980px) calc(100vw - 48px), 560px"
            priority
          />
          </div>
          <div className="cx-hero-badge">
            <b>{scale.workstations}</b>
            <span>workstations in Aftabnagar, Dhaka</span>
          </div>
        </div>
      </div>
    </section>
  );
}
