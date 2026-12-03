import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone, type LucideIcon } from "lucide-react";
import { EnquiryForm } from "@/app/about/enquiry-form";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { GlassCard } from "@/components/ui/GlassCard";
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

export function ContactServicePage({ content, children, hero }: { content: ContactServiceContent; children?: ReactNode; hero?: ReactNode }) {
  const { sectionPrefix, pageId, titlePrefix, titleHighlight, exploreLabel, enquiryTitle, name, description, photo, heroPosition, heroTransformOrigin, capabilitiesHeading, capabilities, operations, faqs, enquiryDescription } = content;
  const parentDivision = content.parentDivision ?? { label: "Contact Center", href: "/services/contact-center" };
  const overviewId = `${sectionPrefix}-capabilities`;
  const enquiryId = `${sectionPrefix}-enquiry`;
  const phoneHref = "tel:" + siteConfig.phone.replace(/[^\d+]/g, "").replace(/^\+8800/, "+880");

  return (
    <main className="services-division" id={pageId}>
      {hero ?? <PageHero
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
          <div className="division-visual division-photo hover-media relative aspect-[4/3] overflow-hidden rounded-[30px] border border-[#8a9cff40] bg-[#0b1028]">
            <Image src={photo.url} alt={photo.alt} fill preload sizes="(min-width: 528px) 480px, 92vw" className="object-cover" style={{ objectPosition: heroPosition, transformOrigin: heroTransformOrigin }} />
          </div>
        }
      />}

      <LogoMarquee stationary />

      <section id={overviewId} aria-labelledby={`${overviewId}-heading`} className="w services-section scroll-mt-24">
        <div className="division-heading">
          <h2 id={`${overviewId}-heading`} className="t2 display">{capabilitiesHeading ?? <>What we <span>handle.</span></>}</h2>
        </div>
        <div className={`grid items-stretch gap-4 sm:grid-cols-2 ${capabilities.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-6"}`}>
          {capabilities.map(({ title, description, icon: Icon }, index) => (
            <GlassCard key={title} className={`hover-panel p-5 sm:p-7 ${capabilities.length === 4 ? "" : capabilities.length === 5 && index >= 3 ? "lg:col-span-3" : "lg:col-span-2"} ${capabilities.length % 2 === 1 && index === capabilities.length - 1 ? "sm:max-lg:col-span-2" : ""}`}>
              <span className="mb-4 inline-grid size-11 place-items-center rounded-xl border border-[#8199ff40] bg-[#8199ff14] text-[#b5c6ff]">
                <Icon size={21} aria-hidden="true" />
              </span>
              <h3 className="display text-xl font-extrabold sm:text-2xl">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#b5c0e2]">{description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section aria-labelledby={`${sectionPrefix}-operations-heading`} className="services-section border-y border-[var(--line)]">
        <div className={`w grid items-center gap-8 ${operations.image ? "lg:grid-cols-2 lg:gap-14" : ""}`}>
          {operations.image && <div className="hover-media relative aspect-[4/3] overflow-hidden rounded-[30px] border border-[var(--line)]">
            <Image src={operations.image.url} alt={operations.image.alt} fill sizes="(min-width: 1024px) 50vw, 92vw" className="object-cover" style={{ objectPosition: operations.image.position }} />
          </div>}
          <div className={!operations.image ? "max-w-3xl" : undefined}>
            <h2 id={`${sectionPrefix}-operations-heading`} className="t2 display">{operations.heading} <span>{operations.highlight}</span></h2>
            <p className="mt-4 text-base leading-relaxed text-[#b5c0e2]">
              {operations.description}
            </p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-relaxed text-[#dce4ff]">
              {operations.notes.map((note) => <li key={note}>{note}</li>)}
            </ul>
            <Link href={parentDivision.href} className="mt-5 inline-flex items-center gap-2 py-2 font-semibold text-[#bbcbff] underline">
              Explore all {parentDivision.label.toLowerCase()} services <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            {operations.relatedLink && (
              <Link href={operations.relatedLink.href} className="block w-fit py-2 font-semibold text-[#bbcbff] underline">
                {operations.relatedLink.label} ↗
              </Link>
            )}
          </div>
        </div>
      </section>

      {children}

      {faqs && (
        <section className="services-section division-faq" aria-labelledby="contact-service-faq-heading">
          <div className="w">
            <div className="division-heading">
              <h2 id="contact-service-faq-heading" className="t2 display">Frequently asked <span>questions.</span></h2>
            </div>
            <FaqAccordion items={faqs} />
          </div>
        </section>
      )}

      <section id={enquiryId} aria-labelledby={`${enquiryId}-heading`} className="w services-section scroll-mt-24">
        <div className="grid gap-7 rounded-[30px] border border-[#8199ff4d] bg-gradient-to-br from-[#202c68] to-[#0c1437] p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
          <div>
            <h2 id={`${enquiryId}-heading`} className="t2 display">Get your <span>{enquiryTitle}.</span></h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#dce4ff]">
              {enquiryDescription}
            </p>
            <a href={phoneHref} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-[#dce4ff] hover:underline">
              <Phone size={16} aria-hidden="true" /> Call {siteConfig.phone}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="block w-fit max-w-full break-all py-2 text-[#dce4ff] underline">{siteConfig.email}</a>
          </div>
          <EnquiryForm email={siteConfig.email} />
        </div>
      </section>
    </main>
  );
}
