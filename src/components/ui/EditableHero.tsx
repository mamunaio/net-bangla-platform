/* eslint-disable @next/next/no-img-element */
import { Button } from "./Button";
import { siteConfig } from "@/content/site";
import type { EditablePage, HeroDraft } from "@/content/page-editor";
import { Breadcrumbs } from "./Breadcrumbs";
import "./editable-hero.css";

export function EditableHero({ hero, page, preview = false }: { hero: HeroDraft; page: EditablePage; preview?: boolean }) {
  const home = page === "home";
  const secondary = home ? siteConfig.hero.secondaryCta : { label: "Discuss your requirements", href: "#web-research-enquiry" };
  return (
    <section id={home ? "home-hero" : undefined} className="editable-hero" data-layout={hero.layout} data-theme={hero.theme} data-spacing={hero.spacing} data-image-first={hero.mobileImageFirst}>
      <div className="editable-hero-inner">
        <div className="editable-hero-copy">
          {!home && !preview && <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: "Lead Generation", href: "/services/lead-generation" }, { label: "Web Research" }]} />}
          <h1 className="display">{hero.title} {hero.highlight && <em>{hero.highlight}</em>}</h1>
          {hero.description.split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="editable-hero-actions">
            {preview ? <>
              <span className="editable-hero-preview-cta">{hero.ctaLabel}</span>
              <span className="editable-hero-preview-cta editable-hero-preview-secondary">{secondary.label}</span>
            </> : <>
              <Button variant="white" href={hero.ctaHref}>{hero.ctaLabel}</Button>
              <Button variant="ghost" href={secondary.href}>{secondary.label}</Button>
            </>}
          </div>
          {home && <ul className="chips">{siteConfig.hero.chips.map((chip) => <li key={chip}><i aria-hidden="true" />{chip}</li>)}</ul>}
        </div>
        <div className="editable-hero-media">
          <img src={hero.image} alt={hero.layout === "Background image" ? "" : hero.alt} width={960} height={640} fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
