import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { divisionsData, getDivisionBySlug } from "@/content/services";
import { PageHero } from "@/components/ui/PageHero";
import { ContactWaves } from "@/components/viz/ContactWaves";
import { LeadFunnel } from "@/components/viz/LeadFunnel";
import { SeoGrowth } from "@/components/viz/SeoGrowth";
import { MarketingOrbits } from "@/components/viz/MarketingOrbits";
import { DataGrid } from "@/components/viz/DataGrid";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { CtaBand } from "@/components/ui/CtaBand";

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

  return {
    title: `${division.title} Services | Net Bangla Ltd`,
    description: division.description,
    openGraph: {
      title: `${division.title} Solutions | Net Bangla Ltd`,
      description: division.tagline,
      url: `https://netbanglaltd.com/services/${division.slug}`,
    },
  };
}

function renderHeroViz(vizType: string) {
  switch (vizType) {
    case "waves":
      return <ContactWaves className="w-[280px] h-[180px]" />;
    case "funnel":
      return <LeadFunnel className="w-[280px] h-[180px]" />;
    case "growth":
      return <SeoGrowth className="w-[280px] h-[180px]" />;
    case "orbits":
      return <MarketingOrbits className="w-[280px] h-[180px]" />;
    case "grid":
      return <DataGrid className="w-[280px] h-[180px]" />;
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
    <main id={`division-${division.slug}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Division Hero */}
      <PageHero
        badge={`${division.title} Division`}
        badgeColor={division.color}
        titlePrefix="Specialized"
        titleHighlight={division.heroHighlight}
        description={division.description}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: division.title },
        ]}
        primaryCta={{ label: "Request team proposal ↗", href: "/sales-enquiry" }}
        secondaryCta={{ label: "Download profile", href: "/business-profile" }}
        visual={
          <div
            className="p-8 rounded-[30px] border border-[var(--line)] bg-[#070d26]/80 backdrop-blur-[12px]"
            style={{ color: division.color }}
          >
            {renderHeroViz(division.vizType)}
          </div>
        }
        accentColor={division.color}
      />

      {/* 2. What Is Included: Ruled Rows */}
      <section className="py-20 md:py-28 border-t border-[var(--line)]">
        <div className="w">
          <Reveal>
            <div className="mb-14">
              <span
                className="text-xs uppercase tracking-wider font-semibold mb-3 block"
                style={{ color: division.color }}
              >
                Division Scope
              </span>
              <h2 className="t2 display text-3xl md:text-5xl font-extrabold text-white tracking-[-0.04em]">
                What is included in this division
              </h2>
            </div>
          </Reveal>

          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {division.services.map((service, index) => (
              <Reveal key={service.slug}>
                <Link
                  href={`/services/${division.slug}/${service.slug}`}
                  className="py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:px-4 transition-all duration-300"
                >
                  <div className="flex items-start md:items-center gap-6">
                    <span className="font-mono text-sm text-[var(--muted)] pt-1 md:pt-0">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="display text-2xl md:text-3xl font-bold text-white group-hover:text-[#4d6bff] transition-colors mb-2">
                        {service.title}
                      </h3>
                      <p className="text-[var(--muted)] text-base max-w-2xl leading-relaxed">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 flex-none">
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full border border-[rgba(255,255,255,0.12)] text-[#cfd8f5] group-hover:border-white transition-colors">
                      Explore deliverables
                    </span>
                    <span
                      className="w-10 h-10 rounded-full flex items-center justify-center bg-[rgba(255,255,255,0.06)] text-white group-hover:rotate-45 transition-transform duration-300"
                      style={{ color: division.color }}
                    >
                      ↗
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How We Work: 4-Step Operating Sequence */}
      <section className="py-20 md:py-28 border-t border-[var(--line)]">
        <div className="w">
          <Reveal>
            <div className="mb-14">
              <span
                className="text-xs uppercase tracking-wider font-semibold mb-3 block"
                style={{ color: division.color }}
              >
                Delivery Methodology
              </span>
              <h2 className="t2 display text-3xl md:text-5xl font-extrabold text-white tracking-[-0.04em]">
                How we work with your team
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {division.workflow.map((w) => (
              <Reveal key={w.step}>
                <GlassCard className="p-8 h-full flex flex-col justify-between border-[rgba(255,255,255,0.08)]">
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
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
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
      <section className="py-20 md:py-28 border-t border-[var(--line)]">
        <div className="w">
          <Reveal>
            <div className="mb-14">
              <span
                className="text-xs uppercase tracking-wider font-semibold mb-3 block"
                style={{ color: division.color }}
              >
                Flexible Contracting
              </span>
              <h2 className="t2 display text-3xl md:text-5xl font-extrabold text-white tracking-[-0.04em]">
                Engagement models built for flexibility
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {division.engagementModels.map((m) => (
              <Reveal key={m.title}>
                <GlassCard className="p-8 h-full flex flex-col justify-between hover:border-[var(--line)] transition-all">
                  <div>
                    <h3 className="display text-2xl font-bold text-white mb-3">
                      {m.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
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
      <section className="py-16 border-t border-[var(--line)]">
        <div className="w">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-[var(--muted)] mb-1 block">
                  Tooling &amp; Infrastructure
                </span>
                <h3 className="display text-2xl font-bold text-white">
                  Supported platforms &amp; environments
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {division.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 rounded-full border border-[var(--line)] bg-[rgba(255,255,255,0.03)] text-sm font-medium text-[#cfd8f5]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. FAQ Accordion */}
      <section className="py-20 md:py-28 border-t border-[var(--line)]">
        <div className="w max-w-4xl">
          <Reveal>
            <div className="mb-14 text-center">
              <span
                className="text-xs uppercase tracking-wider font-semibold mb-3 block"
                style={{ color: division.color }}
              >
                Direct Answers
              </span>
              <h2 className="t2 display text-3xl md:text-5xl font-extrabold text-white tracking-[-0.04em]">
                Frequently asked questions
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <FaqAccordion items={division.faqs} accentColor={division.color} />
          </Reveal>
        </div>
      </section>

      {/* 7. Next Step CTA */}
      <CtaBand
        title={`Scale your ${division.title} operations.`}
        description={`Contact our managing team to configure SLA targets, agent requirements, and pilot onboarding for ${division.title}.`}
        primaryCta={{ label: "Request custom proposal ↗", href: "/sales-enquiry" }}
        secondaryCta={{ label: "Schedule exploratory call", href: "/contact" }}
      />
    </main>
  );
}
