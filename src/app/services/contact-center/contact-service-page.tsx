import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Mail, type LucideIcon } from "lucide-react";
import { EnquiryForm } from "@/app/about/enquiry-form";
import { WhatsAppIcon } from "@/components/corporate/BrandIcons";
import { ClientLogos } from "@/components/corporate/HomeSections";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/content/site";

type CallPhoto = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

export interface ContactServiceContent {
  sectionPrefix: string;
  pageId: string;
  titlePrefix: string;
  titleHighlight: string;
  exploreLabel: string;
  enquiryTitle: string;
  metadataTitle: string;
  path: string;
  name: string;
  description: string;
  photo: CallPhoto;
  heroPosition?: string;
  heroTransformOrigin?: string;
  capabilitiesHeading?: string;
  parentDivision?: { label: string; href: string };
  faqs?: FaqItem[];
  capabilities: { title: string; description: string; icon: LucideIcon }[];
  operations: {
    heading: string;
    highlight: string;
    description: string;
    notes: string[];
    image?: { url: string; alt: string; position?: string };
    relatedLink?: { href: string; label: string };
  };
  enquiryDescription: string;
}

export function contactServiceMetadata(content: ContactServiceContent): Metadata {
  const { metadataTitle, description, path, photo } = content;
  const title = `${metadataTitle} | Net Bangla Ltd`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", siteName: siteConfig.name, images: [photo] },
    twitter: { card: "summary_large_image", title, description, images: [photo] },
  };
}

export function ContactServicePage({ content, children }: { content: ContactServiceContent; children?: ReactNode }) {
  const { sectionPrefix, pageId, titlePrefix, titleHighlight, exploreLabel, enquiryTitle, name, description, photo, heroPosition, heroTransformOrigin, capabilitiesHeading, capabilities, operations, faqs, enquiryDescription } = content;
  const parentDivision = content.parentDivision ?? { label: "Contact Center", href: "/services/contact-center" };
  const overviewId = `${sectionPrefix}-capabilities`;
  const enquiryId = `${sectionPrefix}-enquiry`;

  return (
    <main className="cx-page" id={pageId}>
      <PageHero
        titlePrefix={titlePrefix}
        titleHighlight={titleHighlight}
        description={description}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          parentDivision,
          { label: name },
        ]}
        primaryCta={{ label: exploreLabel, href: `#${overviewId}` }}
        secondaryCta={{ label: "Discuss your requirements", href: `#${enquiryId}` }}
        visual={
          <div className="cx-hero-photo">
            <Image src={photo.url} alt={photo.alt} width={photo.width} height={photo.height} priority sizes="(max-width: 980px) calc(100vw - 48px), 560px" style={{ objectPosition: heroPosition, transformOrigin: heroTransformOrigin }} />
          </div>
        }
      />

      <ClientLogos />

      <section id={overviewId} aria-labelledby={`${overviewId}-heading`} className="cx-section">
        <div className="cx-wrap">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">{name}</span>
              <h2 id={`${overviewId}-heading`} className="cx-title">{capabilitiesHeading ?? <>What we <em>handle.</em></>}</h2>
            </div>
          </div>
          <ul className="cx-caps" data-count={capabilities.length}>
            {capabilities.map(({ title, description, icon: Icon }) => (
              <li key={title}>
                <div className="cx-card cx-cap">
                  <span className="cx-card-icon"><Icon aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby={`${sectionPrefix}-operations-heading`} className="cx-section cx-section-alt">
        <div className={`cx-wrap ${operations.image ? "cx-split" : "cx-narrow-left"}`}>
          {operations.image && (
            <div className="cx-split-media">
              <Image src={operations.image.url} alt={operations.image.alt} width={1600} height={1200} sizes="(max-width: 980px) calc(100vw - 48px), 560px" style={{ objectPosition: operations.image.position }} />
            </div>
          )}
          <div>
            <h2 id={`${sectionPrefix}-operations-heading`} className="cx-title">{operations.heading} <em>{operations.highlight}</em></h2>
            <p className="cx-lead">{operations.description}</p>
            <ul className="cx-ticks">
              {operations.notes.map((note) => <li key={note}><Check aria-hidden="true" />{note}</li>)}
            </ul>
            <div className="cx-link-stack">
              <Link href={parentDivision.href} className="cx-service-link">
                Explore all {parentDivision.label.toLowerCase()} services <ArrowUpRight aria-hidden="true" />
              </Link>
              {operations.relatedLink && (
                <Link href={operations.relatedLink.href} className="cx-service-link">
                  {operations.relatedLink.label} <ArrowUpRight aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {children}

      {faqs && (
        <section className="cx-section" aria-labelledby="contact-service-faq-heading">
          <div className="cx-wrap cx-narrow">
            <div className="cx-head">
              <div>
                <span className="cx-eyebrow">FAQ</span>
                <h2 id="contact-service-faq-heading" className="cx-title">Frequently asked <em>questions.</em></h2>
              </div>
            </div>
            <FaqAccordion items={faqs} />
          </div>
        </section>
      )}

      <section id={enquiryId} aria-labelledby={`${enquiryId}-heading`} className={`cx-section${faqs || children ? " cx-section-alt" : ""}`}>
        <div className="cx-wrap cx-contact">
          <div>
            <span className="cx-eyebrow">Get started</span>
            <h2 id={`${enquiryId}-heading`} className="cx-title">Get your <em>{enquiryTitle}.</em></h2>
            <p className="cx-lead">{enquiryDescription}</p>
            <ul className="cx-contact-list">
              <li><WhatsAppIcon /><div><strong>Phone / WhatsApp</strong><a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${siteConfig.phone}`}>{siteConfig.phone}</a></div></li>
              <li><Mail aria-hidden="true" /><div><strong>Email</strong><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div></li>
            </ul>
          </div>
          <div className="cx-form-card">
            <EnquiryForm email={siteConfig.email} />
          </div>
        </div>
      </section>
    </main>
  );
}
