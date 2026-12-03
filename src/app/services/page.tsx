import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { Stats } from "@/components/home/Stats";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { ServicesMatrixViz } from "@/components/viz/ServicesMatrixViz";
import { divisionsData } from "@/content/services";
import { servicesFaq } from "@/content/services-faq";
import { siteConfig } from "@/content/site";

const enquiryHref = "/about#about-enquiry";
const title = "Business & Technology Outsourcing Services | Net Bangla Limited";
const description = "Explore Net Bangla Limited’s contact center, lead generation, SEO, digital marketing, and data and back-office outsourcing services.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", type: "website", siteName: siteConfig.name },
  twitter: { card: "summary", title, description },
};

export default function ServicesIndexPage() {
  const { email, phone } = siteConfig;
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, "").replace(/^\+8800/, "+880")}`;

  return (
    <main id="services-page">
      <PageHero
        titlePrefix="Business & technology"
        titleHighlight="outsourcing services"
        description="Work with Net Bangla Limited to support your customers, grow your pipeline, and run day-to-day operations across Bangladesh and international markets."
        breadcrumbs={[{ label: "Services" }]}
        primaryCta={{ label: "Explore services", href: "#service-directory" }}
        secondaryCta={{ label: "Discuss your requirements", href: enquiryHref }}
        visual={<ServicesMatrixViz />}
      />

      <LogoMarquee stationary />

      <section id="service-directory" aria-labelledby="service-directory-heading" className="w services-section scroll-mt-24">
        <h2 id="service-directory-heading" className="t2 display mb-8">Explore our <span>service divisions.</span></h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          {divisionsData.map((division, index) => {
            const divisionHref = `/services/${division.slug}`;
            return (
              <article
                key={division.slug}
                className={`hover-panel flex flex-col rounded-[30px] border border-[var(--line)] bg-white/[0.04] p-5 focus-within:border-[#8298ff] sm:p-7 ${index < 3 ? "xl:col-span-2" : "xl:col-span-3"}`}
              >
                <h3 className="display text-2xl font-extrabold leading-tight">
                  <Link href={divisionHref} className="inline-flex items-start gap-2 hover:text-[#bbcbff]">
                    {division.title}
                    <ArrowUpRight size={19} className="mt-1 shrink-0" style={{ color: division.color }} aria-hidden="true" />
                  </Link>
                </h3>
                <p className="mb-5 mt-3 text-base leading-relaxed text-[#b5c0e2]">{division.description}</p>
                <ul className="mt-auto space-y-2 border-t border-[var(--line)] pt-4">
                  {division.services.slice(0, 3).map((service) => (
                    <li key={service.slug}>
                      <Link href={`${divisionHref}#${service.slug}`} className="inline-flex min-h-8 items-center gap-2 rounded-md text-[#dce4ff] hover:text-white hover:underline">
                        <span className="size-1.5 shrink-0 rounded-full" style={{ backgroundColor: division.color }} aria-hidden="true" />
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="services-section border-y border-[var(--line)]">
        <div className="w grid items-center gap-9 lg:grid-cols-2 lg:gap-14">
          <div className="hover-media relative aspect-[4/3] overflow-hidden rounded-[30px] border border-[var(--line)]">
            <Image src="/why-choose-us/business-meeting.jpg" alt="Team reviewing information in a business meeting" fill sizes="(min-width: 1024px) 50vw, 92vw" className="object-cover" />
          </div>
          <div>
            <h2 className="t2 display">Put your data <span>to work.</span></h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#b5c0e2]">
              Turn operational data into reports your team can use. We help organize and process source data, identify patterns, and make performance easier to track.
            </p>
            <ul className="mb-6 mt-5 list-disc space-y-2 pl-5 text-base text-[#dce4ff]">
              <li>Track performance and spot operational bottlenecks.</li>
              <li>Use reporting to identify trends and opportunities.</li>
              <li>Discuss image and document processing requirements as part of your project scope.</li>
            </ul>
            <Button variant="ghost" href="/services/data-back-office#analytics-services-bi">Explore analytics & BI <ArrowUpRight size={17} aria-hidden="true" /></Button>
          </div>
        </div>
      </section>

      <div className="services-achievements services-section">
        <div className="w"><h2 className="t2 display">Our achievements</h2></div>
        <Stats />
      </div>

      <section id="services-faq" aria-labelledby="services-faq-heading" className="w services-section scroll-mt-24">
        <div className="mx-auto max-w-4xl">
          <h2 id="services-faq-heading" className="t2 display mb-8">Frequently asked <span>questions.</span></h2>
          <FaqAccordion items={servicesFaq} />
        </div>
      </section>

      <section aria-labelledby="services-enquiry-heading" className="w services-section services-enquiry">
        <div className="rounded-[30px] border border-[#8199ff4d] bg-gradient-to-br from-[#202c68] to-[#0c1437] p-6 sm:p-9 lg:p-12">
          <h2 id="services-enquiry-heading" className="t2 display">Tell us <span>what you need.</span></h2>
          <p className="mb-6 mt-4 text-base text-[#dce4ff]">Share your goals and requirements so we can put together a proposal.</p>
          <Button href={enquiryHref} variant="white">Discuss your requirements <ArrowUpRight size={17} aria-hidden="true" /></Button>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#dce4ff]">
            <a href={`mailto:${email}`} className="hover:underline">{email}</a>
            <a href={phoneHref} className="hover:underline">{phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
