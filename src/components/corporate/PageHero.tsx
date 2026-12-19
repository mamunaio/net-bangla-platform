import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

type Action = { label: string; href: string };

/** Opening section for inner pages: breadcrumb, title, lead, actions and a photo. */
export function PageHero({
  id,
  crumb,
  eyebrow,
  title,
  highlight,
  lead,
  primary,
  secondary,
  image,
}: {
  id: string;
  crumb: string;
  eyebrow?: string;
  title: string;
  highlight?: string;
  lead: string;
  primary?: Action;
  secondary?: Action;
  image: { src: string; alt: string; width: number; height: number };
}) {
  return (
    <section className="cx-hero cx-page-hero" aria-labelledby={id}>
      <div className="cx-wrap cx-hero-grid">
        <div>
          <nav className="cx-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight aria-hidden="true" />
            <span aria-current="page">{crumb}</span>
          </nav>
          {eyebrow && <span className="cx-hero-eyebrow">{eyebrow}</span>}
          <h1 id={id}>
            {title}
            {highlight && <> <em>{highlight}</em></>}
          </h1>
          <p className="cx-hero-lead">{lead}</p>
          {(primary || secondary) && (
            <div className="cx-hero-actions">
              {primary && <Link href={primary.href} className="cx-btn cx-btn-primary">{primary.label}<ArrowRight aria-hidden="true" /></Link>}
              {secondary && <Link href={secondary.href} className="cx-btn cx-btn-outline">{secondary.label}</Link>}
            </div>
          )}
        </div>
        <div className="cx-hero-media">
          <div className="cx-hero-photo">
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(max-width: 980px) calc(100vw - 48px), 560px" priority />
          </div>
        </div>
      </div>
    </section>
  );
}
