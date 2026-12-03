import { siteConfig } from "./site";
import { webResearchServicePath } from "./services";

export const layouts = ["Image right", "Image left", "Background image"] as const;
export const themes = ["Midnight", "Indigo", "Teal"] as const;
export const spacingOptions = ["Compact", "Comfortable", "Spacious"] as const;

export type HeroDraft = {
  title: string;
  highlight: string;
  description: string;
  image: string;
  alt: string;
  ctaLabel: string;
  ctaHref: string;
  layout: (typeof layouts)[number];
  theme: (typeof themes)[number];
  spacing: (typeof spacingOptions)[number];
  mobileImageFirst: boolean;
};

const designDefaults = { layout: layouts[0], theme: themes[0], spacing: spacingOptions[1], mobileImageFirst: false };

export const editablePages = {
  home: {
    label: "Home",
    path: "/",
    hero: {
      ...designDefaults,
      title: siteConfig.hero.titlePrefix,
      highlight: siteConfig.hero.titleEmphasis,
      description: siteConfig.hero.description,
      image: "/why-choose-us/office-workspace.jpg",
      alt: "An open-plan workspace",
      ctaLabel: siteConfig.hero.primaryCta.label,
      ctaHref: siteConfig.hero.primaryCta.href,
    },
  },
  "web-research": {
    label: "Web Research",
    path: webResearchServicePath,
    hero: {
      ...designDefaults,
      title: "Web",
      highlight: "Research",
      description: "Make better-informed decisions with research from public web sources. We gather market, competitor, and account data and organize it so your team can trace findings back to the source.",
      image: "/partner-success/digital-consulting-tablet.jpg",
      alt: "Two colleagues reviewing notes together beside a laptop",
      ctaLabel: "Explore research services",
      ctaHref: "#web-research-capabilities",
    },
  },
} satisfies Record<string, { label: string; path: string; hero: HeroDraft }>;

export type EditablePage = keyof typeof editablePages;
export function isEditablePage(value: string): value is EditablePage {
  return Object.hasOwn(editablePages, value);
}
