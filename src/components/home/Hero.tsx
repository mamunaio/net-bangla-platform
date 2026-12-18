import { siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { HeroOrbit } from "./HeroOrbit";

/** The text of the home hero that the page editor can change. */
export type HeroText = {
  title: string;
  highlight: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

const { hero } = siteConfig;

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
    <section className="hx" id="home-hero" aria-labelledby="home-hero-title">
      <div>
        <h1 id="home-hero-title" className="display">
          {content.title}
          {content.highlight && <> <em>{content.highlight}</em></>}
        </h1>
        {lead && <p className="hx-lead">{lead}</p>}
        <div className="ctas">
          <Button variant="white" href={content.ctaHref}>
            {content.ctaLabel}
          </Button>
          <Button variant="ghost" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </Button>
        </div>
        {more.map((paragraph, index) => (
          <p key={index} className="hx-more">
            {paragraph}
          </p>
        ))}
        <ul className="chips">
          {hero.chips.map((chip) => (
            <li key={chip}>
              <i aria-hidden="true" />
              {chip}
            </li>
          ))}
        </ul>
      </div>

      <HeroOrbit />
    </section>
  );
}
