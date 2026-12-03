import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { divisionsData, getDivisionBySlug, getServicePagePath } from "@/content/services";
import { EnquiryForm } from "@/app/about/enquiry-form";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { PageHero } from "@/components/ui/PageHero";
import { ContactWaves } from "@/components/viz/ContactWaves";
import { LeadFunnel } from "@/components/viz/LeadFunnel";
import { SeoGrowth } from "@/components/viz/SeoGrowth";
import { MarketingOrbits } from "@/components/viz/MarketingOrbits";
import { DataGrid } from "@/components/viz/DataGrid";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/content/site";

import { ServiceDetailsSection } from "./service-details-section";
import "./service-details.css";

const contactCenterPhoto = "/partner-success/contact-center-agents.webp";
const contactCenterPhotoAlt = "Two support agents wearing headsets at their desks";

const leadPhoto = { url: "/why-choose-us/team-collaboration.jpg", width: 2400, height: 1600, alt: "Two colleagues high-fiving during a meeting" };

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
  const title = isLeadGeneration ? "B2B & B2C Lead Generation | Net Bangla Ltd" : `${name} Services | Net Bangla Ltd`;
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

function renderHeroViz(vizType: string) {
  switch (vizType) {
    case "waves":
      return <ContactWaves className="division-diagram" />;
    case "funnel":
      return <LeadFunnel className="division-diagram" />;
    case "growth":
      return <SeoGrowth className="division-diagram" />;
    case "orbits":
      return <MarketingOrbits className="division-diagram" />;
    case "grid":
      return <DataGrid className="division-diagram" />;
    default:
      return null;
  }
}

export default async function DivisionPage({ params }: PageProps) {
  const { division: divisionSlug } = await params;
  const division = getDivisionBySlug(divisionSlug);

  if (!division) {
    notFound();
  }

  const isContactCenter = division.slug === "contact-center";
  const isLeadGeneration = division.slug === "lead-generation";
  const hasHeroPhoto = isContactCenter || isLeadGeneration;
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

  return (
    <main className="services-division" id={`division-${division.slug}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Division Hero */}
      <PageHero
        titlePrefix={isLeadGeneration ? "B2B & B2C" : isContactCenter ? "Contact Center" : division.title}
        titleHighlight={isLeadGeneration ? "Lead Generation" : "services"}
        description={division.description}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: division.title },
        ]}
        primaryCta={{ label: "Explore services", href: "#division-services" }}
        secondaryCta={{ label: "Discuss your requirements", href: isContactCenter ? "/about#about-enquiry" : `#${enquiryId}` }}
        visual={hasHeroPhoto ? (
          <div className="division-visual division-photo hover-media relative aspect-[4/3] overflow-hidden rounded-[30px] border border-[#8a9cff40] bg-[#0b1028]">
            <Image
              src={isLeadGeneration ? leadPhoto.url : contactCenterPhoto}
              alt={isLeadGeneration ? leadPhoto.alt : contactCenterPhotoAlt}
              fill
              preload
              sizes="(min-width: 1024px) 480px, (min-width: 528px) 480px, 92vw"
              className={isLeadGeneration ? "object-cover" : "object-cover object-[center_60%]"}
            />
          </div>
        ) : (
          <div
            className="division-visual rounded-[30px] border border-[#8a9cff40] bg-gradient-to-br from-[#18234f] to-[#0b1028]" aria-hidden="true"
            style={{ color: division.color }}
          >
            {renderHeroViz(division.vizType)}
          </div>
        )}
        accentColor={division.color}
      />

      {!isContactCenter && <LogoMarquee stationary />}

      {/* 2. What Is Included: Ruled Rows */}
      <ServiceDetailsSection>
        <div className="w">
          <Reveal>
            <div className="division-heading">
              <h2 className="t2 display">
                Included services
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-3">
            {division.services.map((service) => {
              const servicePage = getServicePagePath(division.slug, service.slug);
              return (
                <Reveal key={service.slug}>
                  <details id={service.slug} className="division-service hover-panel scroll-mt-28 rounded-[22px] border border-[var(--line)] bg-white/[0.04]">
                    <summary className="division-summary cursor-pointer rounded-[20px] px-4 py-4 text-lg font-bold text-white marker:text-[#9bb7ff] hover:text-[#c5d2ff] sm:px-6 sm:text-xl">
                      <span>{service.title}</span>
                      <span className="mt-1 block text-sm font-normal leading-relaxed text-[#b5c0e2]">
                        {service.tagline}
                      </span>
                    </summary>
                    <div className="border-t border-[var(--line)] px-4 py-5 sm:px-6">
                      <p className="text-base leading-relaxed text-[#dce4ff]">{service.overview}</p>
                      <h4 className="display mb-2 mt-5 text-lg font-bold">Deliverables</h4>
                      <ul className="list-disc space-y-2 pl-5 text-[#b5c0e2]">
                        {service.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
                      </ul>
                      {servicePage && (
                        <Link href={servicePage} className="mt-4 inline-flex min-h-8 items-center font-semibold text-[#bbcbff] underline">
                          Explore {service.title} ↗
                        </Link>
                      )}
                    </div>
                  </details>
                </Reveal>
              );
            })}
          </div>
        </div>
      </ServiceDetailsSection>

      {/* 3. How We Work: 4-Step Operating Sequence */}
      <section className="services-section border-t border-[var(--line)]">
        <div className="w">
          <Reveal>
            <div className="division-heading">
              <h2 className="t2 display">
                How we work with your team
              </h2>
              {isContactCenter && (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#b5c0e2]">
                  We work with your team to understand what customers need, agree how to handle and escalate requests, and use feedback to improve service over time.
                </p>
              )}
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {division.workflow.map((w) => (
              <Reveal key={w.step}>
                <GlassCard className="hover-panel h-full p-5 sm:p-6">
                  <div>
                    <span
                      className="font-mono text-xs font-bold px-2.5 py-1 rounded-md mb-6 inline-block"
                      style={{
                        backgroundColor: `${division.color}20`,
                        color: division.color,
                      }}
                    >
                      STEP {w.step}
                    </span>
                    <h3 className="display text-xl font-bold text-white mb-3">
                      {w.title}
                    </h3>
                    <p className="text-base text-[#b5c0e2] leading-relaxed">
                      {w.description}
                    </p>
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Engagement Models */}
      <section className="services-section border-t border-[var(--line)]">
        <div className="w">
          <Reveal>
            <div className="division-heading">
              <h2 className="t2 display">
                Engagement models
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {division.engagementModels.map((m) => (
              <Reveal key={m.title}>
                <GlassCard className="hover-panel flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="display text-2xl font-bold text-white mb-3">
                      {m.title}
                    </h3>
                    <p className="text-base text-[#b5c0e2] leading-relaxed mb-6">
                      {m.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] text-xs text-[#cfd8f5]">
                    <b className="text-white block mb-1">Best suited for:</b>
                    {m.bestFor}
                  </div>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Tools & Technology Stack */}
      <section className="services-section border-t border-[var(--line)]">
        <div className="w">
          <Reveal>
            <div className="grid gap-5 lg:grid-cols-[1fr_1.5fr] lg:items-center">
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-[var(--muted)] mb-1 block">
                  Tooling &amp; Infrastructure
                </span>
                <h3 className="display text-2xl font-bold text-white">
                  Supported platforms &amp; environments
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {division.tools.map((tool) => {
                  const logo = platformLogos[tool];

                  return (
                    <span
                      key={tool}
                      className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--line)] bg-white/[0.03] px-4 py-2 text-sm font-medium text-[#dce4ff]"
                    >
                      {logo && (
                        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white">
                          <Image src={"/platform-logos/" + logo + ".png"} alt="" width={18} height={18} className="object-contain" />
                        </span>
                      )}
                      {tool}
                    </span>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. FAQ Accordion */}
      <section className="services-section division-faq border-t border-[var(--line)]">
        <div className="w">
          <Reveal>
            <div className="division-heading">
              <h2 className="t2 display">
                Frequently asked questions
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <FaqAccordion items={division.faqs} accentColor={division.color} />
          </Reveal>
        </div>
      </section>

      {!isContactCenter ? (
        <section id={enquiryId} className="services-section scroll-mt-24 border-t border-[var(--line)]" aria-labelledby={`${enquiryId}-title`}>
          <div className="w grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
            <div className="min-w-0">
              <h2 id={`${enquiryId}-title`} className="t2 display">Get a <span>{division.title} proposal.</span></h2>
              <p className="mb-6 mt-4 max-w-lg leading-relaxed text-[#dce4ff]">
                Share your goals and the work you need help with so we can discuss a proposal.
              </p>
              <Button href={phoneHref} variant="ghost">Call {siteConfig.phone}</Button>
            </div>
            <GlassCard className="min-w-0 p-5 sm:p-8">
              <EnquiryForm email={siteConfig.email} />
            </GlassCard>
          </div>
        </section>
      ) : (
        <section className="w services-section" aria-labelledby="division-enquiry">
          <div className="rounded-[30px] border border-[#8199ff4d] bg-gradient-to-br from-[#202c68] to-[#0c1437] p-6 sm:p-9 lg:p-12">
            <h2 id="division-enquiry" className="t2 display">Tell us <span>what you need.</span></h2>
            <p className="mb-6 mt-4 text-base text-[#dce4ff]">Share your requirements so we can put together a proposal.</p>
            <div className="flex flex-wrap gap-3">
              <Button href="/about#about-enquiry" variant="white">Request a proposal</Button>
              <Button href={siteConfig.header.cta.href} variant="ghost">Download business profile</Button>
              {isContactCenter && (
                <a href={phoneHref} className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-[#dce4ff] hover:underline">
                  Call {siteConfig.phone}
                </a>
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
