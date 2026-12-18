/* eslint-disable @next/next/no-img-element */
import { Button } from "./Button";
import type { EditablePage, HeroDraft } from "@/content/page-editor";
import { Breadcrumbs } from "./Breadcrumbs";
import "./editable-hero.css";

/** Editable hero for service pages. The home page uses the standard Hero. */
export function EditableHero({ hero, preview = false }: { hero: HeroDraft; page: Exclude<EditablePage, "home">; preview?: boolean }) {
  const secondary = { label: "Discuss your requirements", href: "#web-research-enquiry" };
  return (
    <section className="editable-hero" data-layout={hero.layout} data-theme={hero.theme} data-spacing={hero.spacing} data-image-first={hero.mobileImageFirst}>
      <div className="editable-hero-inner">
        <div className="editable-hero-copy">
          {!preview && <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: "Lead Generation", href: "/services/lead-generation" }, { label: "Web Research" }]} />}
          <h1 className="display">{hero.title} {hero.highlight && <em>{hero.highlight}</em>}</h1>
          {hero.description.split(/\n\s*\n/).filter((paragraph) => paragraph.trim()).map((paragraph, index) => (
            <p key={index}>{paragraph.trim()}</p>
          ))}
          <div className="editable-hero-actions">
            {preview ? <>
              <span className="editable-hero-preview-cta">{hero.ctaLabel}</span>
              <span className="editable-hero-preview-cta editable-hero-preview-secondary">{secondary.label}</span>
            </> : <>
              <Button variant="white" href={hero.ctaHref} className="cx-btn-light">{hero.ctaLabel}</Button>
              <Button variant="ghost" href={secondary.href} className="cx-btn-ghost-light">{secondary.label}</Button>
            </>}
          </div>
        </div>
        <div className="editable-hero-media">
          <img src={hero.image} alt={hero.layout === "Background image" ? "" : hero.alt} width={960} height={640} fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
