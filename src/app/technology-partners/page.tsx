import { Suspense } from "react";
import { partnerCount, partnerLogos } from "@/content/admin-defaults";
import { editedPartners } from "@/lib/public-content";
import type { Metadata } from "next";
import Image from "next/image";

import { EnquiryForm } from "@/app/about/enquiry-form";
import { Stats } from "@/components/home/Stats";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/content/site";

const path = "/technology-partners";
const title = "Technology Partners and Associations | Net Bangla Ltd";
const description = "Net Bangla works with technology providers and participates in industry associations to deliver reliable, scalable services for clients.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: siteConfig.name, type: "website" },
};

export default function TechnologyPartnersPage() {
  return <Suspense fallback={null}><TechnologyPartnersPageContent /></Suspense>;
}

async function TechnologyPartnersPageContent() {
  const logos = await editedPartners(partnerLogos);
  const partners = logos.slice(0, partnerCount);
  const associations = logos.slice(partnerCount);
  return (
    <main id="technology-partners-page" className="cx-page">
      <PageHero
        titlePrefix="Technology partners"
        titleHighlight="and associations"
        description={description}
        breadcrumbs={[{ label: "Technology Partners" }]}
        primaryCta={{ label: "Request a meeting", href: "#partner-enquiry" }}
        secondaryCta={{ label: "View partners", href: "#partner-directory" }}
      />

      <section id="partner-directory" className="cx-section" aria-label="Partners and associations">
        <div className="cx-wrap cx-partner-groups">
          {[{ id: "technology-partners-heading", title: "Technology partners", eyebrow: "Partners", items: partners }, { id: "industry-associations-heading", title: "Industry associations", eyebrow: "Associations", items: associations }].map(({ id, title, eyebrow, items }) => (
            <section key={id} aria-labelledby={id}>
              <div className="cx-head">
                <div>
                  <span className="cx-eyebrow">{eyebrow}</span>
                  <h2 id={id} className="cx-title">{title}</h2>
                </div>
              </div>
              <ul className="cx-partners">
                {items.map(({ name, image }) => (
                  <li key={name}>
                    <div className="cx-partner-logo">
                      <Image src={`/technology-partners/${image}`} alt="" fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 45vw" />
                    </div>
                    <p>{name}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <Stats heading="Our achievements" />

      <section id="partner-enquiry" className="cx-section" aria-labelledby="partner-enquiry-heading">
        <div className="cx-wrap cx-contact">
          <div>
            <span className="cx-eyebrow">Work with us</span>
            <h2 id="partner-enquiry-heading" className="cx-title">Discuss <em>your requirements.</em></h2>
            <p className="cx-lead">Tell us about your project and where you need technology or outsourcing support. Include your availability if you would like to arrange a meeting.</p>
            <Button href="tel:+8801970711632" variant="ghost" className="cx-mt">Call {siteConfig.phone}</Button>
          </div>
          <div className="cx-form-card">
            <EnquiryForm email={siteConfig.email} />
          </div>
        </div>
      </section>
    </main>
  );
}
