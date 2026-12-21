import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronDown } from "lucide-react";

import { divisionsData, getDivisionBySlug, getServicePagePath } from "@/content/services";
import { EnquiryForm } from "@/app/about/enquiry-form";
import { ClientLogos } from "@/components/corporate/HomeSections";
import { HeroPhoto } from "@/components/ui/HeroPhoto";
import { PageHero } from "@/components/ui/PageHero";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/content/site";

import { ServiceDetailsSection } from "./service-details-section";
import "./service-details.css";

const contactCenterPhoto = "/partner-success/contact-center-agents.webp";
const contactCenterPhotoAlt = "Two support agents wearing headsets at their desks";

const leadPhoto = { url: "/why-choose-us/team-collaboration.jpg", width: 2400, height: 1600, alt: "Two colleagues high-fiving during a meeting" };

/** The photo beside each division's page title. */
const heroPhotos: Record<string, { url: string; width: number; height: number; alt: string; position?: string }> = {
  "contact-center": { url: "/partner-success/cx-operations-specialists.jpg", width: 2000, height: 1500, alt: "Two support agents wearing headsets at their desks" },
  "lead-generation": leadPhoto,
  seo: { url: "/partner-success/cx-team-wide.jpg", width: 2000, height: 1333, alt: "A colleague pointing at a laptop screen during a review" },
  "digital-marketing": { url: "/partner-success/executive-advisory-meeting.jpg", width: 2000, height: 1333, alt: "A team meeting around a conference table with laptops" },
  "data-back-office": { url: "/inbound-call/team-review-meeting.webp", width: 1440, height: 960, alt: "Team reviewing performance charts on a laptop" },
  "it-enabled-services": { url: "/industries/tech.webp", width: 800, height: 490, alt: "Rows of equipment racks in a data center" },
  "solar-power-solutions": { url: "/solar/engineering.jpg", width: 1488, height: 1057, alt: "Two engineers in safety vests inspecting rooftop solar panels at sunset" },
  "safety-security": { url: "/hero/modern-interior.jpg", width: 2000, height: 1335, alt: "A modern office interior with a meeting table" },
};

/** "Contact center" reads as "Contact center services"; some titles already end that way. */
function splitTitle(title: string): [prefix: string, highlight: string] {
  const match = /^(.+) (services|solutions)$/i.exec(title);
  return match ? [match[1], match[2]] : [title, "services"];
}

const platformLogos: Record<string, string> = {
  "Apollo.io": "apollo",
  "LinkedIn Sales Navigator": "linkedin",
  ZoomInfo: "zoominfo",
  Clay: "clay",
  "HubSpot CRM": "hubspot",
  "Instantly.ai": "instantly",
  Zendesk: "zendesk",
  Freshdesk: "freshdesk",
  "Genesys Cloud": "genesys",
  "Twilio Flex": "twilio",
  Intercom: "intercom",
  "Salesforce Service Cloud": "salesforce",
  Ahrefs: "ahrefs",
  SEMrush: "semrush",
  "Screaming Frog": "screamingfrog",
  "Google Search Console": "searchconsole",
  SurferSEO: "surfer",
  Sitebulb: "sitebulb",
  "Google Ads": "googleads",
  "Meta Ads Manager": "meta",
  "LinkedIn Campaign Manager": "linkedin-campaign",
  HubSpot: "hubspot",
  "Triple Whale": "triplewhale",
  GA4: "analytics",
  "Power BI": "powerbi",
  Tableau: "tableau",
  QuickBooks: "quickbooks",
  Xero: "xero",
  NetSuite: "netsuite",
  "Excel Advanced VBA": "excel",
  Alteryx: "alteryx",
};

export const instant = false;

export async function generateStaticParams() {
  return divisionsData.map((d) => ({
    division: d.slug,
  }));
}

interface PageProps {
  params: Promise<{ division: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { division: divisionSlug } = await params;
  const division = getDivisionBySlug(divisionSlug);
  if (!division) return {};

  const name = division.slug === "contact-center" ? "Contact Center" : division.title;
  const isLeadGeneration = division.slug === "lead-generation";
  const title = isLeadGeneration ? "B2B & B2C Lead Generation | Net Bangla Ltd" : `${/(services|solutions)$/i.test(name) ? name : `${name} Services`} | Net Bangla Ltd`;
  const description = division.description;
  const url = `/services/${division.slug}`;
  const images = division.slug === "contact-center"
    ? [{ url: contactCenterPhoto, width: 640, height: 960, alt: contactCenterPhotoAlt }]
    : isLeadGeneration ? [leadPhoto] : undefined;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: siteConfig.name, images },
    twitter: { card: images ? "summary_large_image" : "summary", title, description, images },
  };
}

export default async function DivisionPage({ params }: PageProps) {
  const { division: divisionSlug } = await params;
  const division = getDivisionBySlug(divisionSlug);

  if (!division) {
    notFound();
  }

  const isContactCenter = division.slug === "contact-center";
  const isLeadGeneration = division.slug === "lead-generation";
  const [titlePrefix, titleHighlight] = splitTitle(division.title);
  const enquiryId = `${division.slug}-enquiry`;
  const phoneHref = 'tel:' + siteConfig.phone.replace(/[^\d+]/g, "").replace(/^\+8800/, "+880");

  // Division Service JSON-LD Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: division.title,
    provider: {
      "@type": "Organization",
      name: "Net Bangla Ltd",
      url: "https://netbanglaltd.com",
    },
    description: division.description,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${division.title} Offerings`,
      itemListElement: division.services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.tagline,
        },
      })),
    },
  };

  const heroPhoto = heroPhotos[division.slug];

  return (
    <main className="cx-page" id={`division-${division.slug}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        titlePrefix={isLeadGeneration ? "B2B & B2C" : isContactCenter ? "Contact Center" : titlePrefix}
        titleHighlight={isLeadGeneration ? "Lead Generation" : titleHighlight}
        description={division.description}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: division.title },
        ]}
        primaryCta={{ label: "Explore services", href: "#division-services" }}
        secondaryCta={{ label: "Discuss your requirements", href: isContactCenter ? "/about#about-enquiry" : `#${enquiryId}` }}
        visual={heroPhoto && <HeroPhoto src={heroPhoto.url} alt={heroPhoto.alt} width={heroPhoto.width} height={heroPhoto.height} />}
      />

      {!isContactCenter && <ClientLogos />}

      <ServiceDetailsSection>
        <div className="cx-wrap">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">{division.title}</span>
              <h2 className="cx-title">Included services</h2>
            </div>
          </div>

          <div className="cx-service-list">
            {division.services.map((service) => {
              const servicePage = getServicePagePath(division.slug, service.slug);
              return (
                <details key={service.slug} id={service.slug} className="division-service cx-service">
                  <summary>
                    <span className="cx-service-head">
                      <span className="cx-service-title">{service.title}</span>
                      <span className="cx-service-tagline">{service.tagline}</span>
                    </span>
                    <span className="cx-faq-icon" aria-hidden="true"><ChevronDown /></span>
                  </summary>
                  <div className="cx-service-body">
                    <p>{service.overview}</p>
                    <h3>Deliverables</h3>
                    <ul>
                      {service.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
                    </ul>
                    {servicePage && (
                      <Link href={servicePage} className="cx-service-link">
                        Explore {service.title} <ArrowUpRight aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </ServiceDetailsSection>

      <section className="cx-section cx-section-alt" aria-labelledby="division-workflow-title">
        <div className="cx-wrap">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">Process</span>
              <h2 id="division-workflow-title" className="cx-title">How we work with your team</h2>
              {isContactCenter && (
                <p className="cx-lead">
                  We work with your team to understand what customers need, agree how to handle and escalate requests, and use feedback to improve service over time.
                </p>
              )}
            </div>
          </div>
          <ol className="cx-steps">
            {division.workflow.map((w) => (
              <li key={w.step}>
                <span className="cx-step-num" aria-hidden="true">{w.step}</span>
                <h3><span className="sr-only">Step {w.step}: </span>{w.title}</h3>
                <p>{w.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cx-section" aria-labelledby="division-models-title">
        <div className="cx-wrap">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">Engagement</span>
              <h2 id="division-models-title" className="cx-title">Engagement models</h2>
            </div>
          </div>
          <ul className="cx-cards">
            {division.engagementModels.map((m) => (
              <li key={m.title}>
                <div className="cx-card cx-model">
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                  <div className="cx-model-fit">
                    <b>Best suited for:</b>
                    {m.bestFor}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cx-section cx-section-alt cx-tools-section" aria-labelledby="division-tools-title">
        <div className="cx-wrap cx-tools">
          <div>
            <span className="cx-eyebrow">Tooling &amp; Infrastructure</span>
            <h2 id="division-tools-title" className="cx-tools-title">Supported platforms &amp; environments</h2>
          </div>
          <ul className="cx-chips">
            {division.tools.map((tool) => {
              const logo = platformLogos[tool];
              return (
                <li key={tool}>
                  {logo && (
                    <span className="cx-chip-logo">
                      <Image src={"/platform-logos/" + logo + ".png"} alt="" width={18} height={18} />
                    </span>
                  )}
                  {tool}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="cx-section" aria-labelledby="division-faq-title">
        <div className="cx-wrap cx-narrow">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">FAQ</span>
              <h2 id="division-faq-title" className="cx-title">Frequently asked questions</h2>
            </div>
          </div>
          <FaqAccordion items={division.faqs} />
        </div>
      </section>

      {!isContactCenter ? (
        <section id={enquiryId} className="cx-section cx-section-alt" aria-labelledby={`${enquiryId}-title`}>
          <div className="cx-wrap cx-contact">
            <div>
              <span className="cx-eyebrow">Proposal</span>
              <h2 id={`${enquiryId}-title`} className="cx-title">Get a <em>{division.title} proposal.</em></h2>
              <p className="cx-lead">
                Share your goals and the work you need help with so we can discuss a proposal.
              </p>
              <Button href={phoneHref} variant="ghost" className="cx-mt">Call {siteConfig.phone}</Button>
            </div>
            <div className="cx-form-card">
              <EnquiryForm email={siteConfig.email} />
            </div>
          </div>
        </section>
      ) : (
        <section className="cx-band cx-band-spaced" aria-labelledby="division-enquiry">
          <div className="cx-wrap">
            <div className="cx-band-card">
              <div>
                <h2 id="division-enquiry">Tell us what you need.</h2>
                <p>Share your requirements so we can put together a proposal.</p>
              </div>
              <div className="cx-band-actions">
                <Link href="/about#about-enquiry" className="cx-btn cx-btn-light">Request a proposal</Link>
                <a href={siteConfig.header.cta.href} className="cx-btn cx-btn-ghost-light">Download business profile</a>
                <a href={phoneHref} className="cx-btn cx-btn-ghost-light">Call {siteConfig.phone}</a>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
