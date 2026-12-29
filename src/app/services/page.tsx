import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/corporate/BrandIcons";
import { ClientLogos } from "@/components/corporate/HomeSections";
import { divisionIcon } from "@/components/corporate/divisionIcons";
import { Stats } from "@/components/home/Stats";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { HeroPhoto } from "@/components/ui/HeroPhoto";
import { PageHero } from "@/components/ui/PageHero";
import { divisionsData } from "@/content/services";
import { servicesHubFaq } from "@/content/service-page-faqs";
import { siteConfig } from "@/content/site";

const enquiryHref = "/about#about-enquiry";
const title = "Business & Technology Services | Net Bangla Limited";
const description = "Explore Net Bangla Limited’s contact center, lead generation, SEO, digital marketing, back-office, IT, solar power, and safety and security services.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", type: "website", siteName: siteConfig.name },
  twitter: { card: "summary", title, description },
};

export default function ServicesIndexPage() {
  const { email, phone } = siteConfig;

  return (
    <main id="services-page" className="cx-page">
      <PageHero
        titlePrefix="Business & technology"
        titleHighlight="services"
        description="Work with Net Bangla Limited to support your customers, run day-to-day operations, and build the IT, solar, and security infrastructure behind them, across Bangladesh and international markets."
        breadcrumbs={[{ label: "Services" }]}
        primaryCta={{ label: "Explore services", href: "#service-directory" }}
        secondaryCta={{ label: "Discuss your requirements", href: enquiryHref }}
        visual={<HeroPhoto src="/partner-success/contact-center-agents-hires.jpg" alt="Net Bangla customer support specialist at work with a headset" width={2000} height={1450} />}
      />

      <ClientLogos />

      <section id="service-directory" aria-labelledby="service-directory-heading" className="cx-section">
        <div className="cx-wrap">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">Service divisions</span>
              <h2 id="service-directory-heading" className="cx-title">Explore our <em>service divisions.</em></h2>
            </div>
          </div>
          <ul className="cx-divisions">
            {divisionsData.map((division) => {
              const divisionHref = `/services/${division.slug}`;
              const Icon = divisionIcon(division.slug);
              return (
                <li key={division.slug}>
                  <article className="cx-division">
                    <span className="cx-card-icon"><Icon aria-hidden="true" /></span>
                    <h3>
                      <Link href={divisionHref}>
                        {division.title}
                        <ArrowUpRight aria-hidden="true" />
                      </Link>
                    </h3>
                    <p>{division.description}</p>
                    <ul className="cx-division-links">
                      {division.services.slice(0, 3).map((service) => (
                        <li key={service.slug}>
                          <Link href={`${divisionHref}#${service.slug}`}>
                            <ArrowRight aria-hidden="true" />
                            {service.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="cx-section cx-section-alt" aria-labelledby="services-data-heading">
        <div className="cx-wrap cx-split">
          <div className="cx-split-media">
            <Image src="/partner-success/digital-consulting-tablet.jpg" alt="Two colleagues reviewing data together on a laptop" width={2000} height={1333} sizes="(max-width: 980px) calc(100vw - 48px), 560px" />
          </div>
          <div>
            <span className="cx-eyebrow">Analytics & BI</span>
            <h2 id="services-data-heading" className="cx-title">Put your data <em>to work.</em></h2>
            <p className="cx-lead">
              Turn operational data into reports your team can use. We help organize and process source data, identify patterns, and make performance easier to track.
            </p>
            <ul className="cx-ticks">
              <li><Check aria-hidden="true" />Track performance and spot operational bottlenecks.</li>
              <li><Check aria-hidden="true" />Use reporting to identify trends and opportunities.</li>
              <li><Check aria-hidden="true" />Discuss image and document processing requirements as part of your project scope.</li>
            </ul>
            <Button variant="ghost" href="/services/data-back-office#analytics-services-bi">Explore analytics & BI <ArrowUpRight aria-hidden="true" /></Button>
          </div>
        </div>
      </section>

      <Stats heading="Our achievements" />

      <section id="services-faq" aria-labelledby="services-faq-heading" className="cx-section">
        <div className="cx-wrap cx-narrow">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">FAQ</span>
              <h2 id="services-faq-heading" className="cx-title">Frequently asked <em>questions.</em></h2>
            </div>
          </div>
          <FaqAccordion items={servicesHubFaq} />
        </div>
      </section>

      <section aria-labelledby="services-enquiry-heading" className="cx-band cx-band-spaced">
        <div className="cx-wrap">
          <div className="cx-band-card">
            <div>
              <h2 id="services-enquiry-heading">Tell us what you need.</h2>
              <p>Share your goals and requirements so we can put together a proposal.</p>
              <div className="cx-band-contacts">
                <a href={`mailto:${email}`}><Mail aria-hidden="true" />{email}</a>
                <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${phone}`}><WhatsAppIcon />{phone}</a>
              </div>
            </div>
            <div className="cx-band-actions">
              <Link href={enquiryHref} className="cx-btn cx-btn-light">Discuss your requirements <ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
