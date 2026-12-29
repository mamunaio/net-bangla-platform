import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";

import { EnquiryForm } from "@/app/about/enquiry-form";
import { WhatsAppIcon } from "@/components/corporate/BrandIcons";
import { Button } from "@/components/ui/Button";
import { HeroPhoto } from "@/components/ui/HeroPhoto";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/content/site";

const path = "/sales-enquiry";
const title = "Sales Enquiry | Net Bangla Ltd";
const description = "Ask about Net Bangla’s products and services. Tell us what your business needs and our team can help you find the right service.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: siteConfig.name, type: "website" },
};

export default function SalesEnquiryPage() {
  return (
    <main id="sales-enquiry-page" className="cx-page">
      <PageHero
        titlePrefix="Sales"
        titleHighlight="Enquiry"
        description={description}
        breadcrumbs={[{ label: "Sales Enquiry" }]}
        primaryCta={{ label: "Send an enquiry", href: "#sales-enquiry-form" }}
        visual={<HeroPhoto src="/hero/corporate-handshake.jpg" alt="Two business leaders shaking hands after agreeing a partnership" width={1376} height={768} />}
      />

      <section id="sales-enquiry-form" className="cx-section cx-section-alt" aria-labelledby="sales-enquiry-heading">
        <div className="cx-wrap cx-contact">
          <div>
            <span className="cx-eyebrow">Sales</span>
            <h2 id="sales-enquiry-heading" className="cx-title">How can we help?</h2>
            <p className="cx-lead">Choose a service and share any questions about your requirements. Our team will follow up by email.</p>
            <div className="cx-info-card">
              <h3>Get in touch</h3>
              <ul className="cx-contact-list">
                {siteConfig.footer.locations.map(({ name, address }) => (
                  <li key={name}><MapPin aria-hidden="true" /><div><strong>{name}</strong><span>{address}</span></div></li>
                ))}
                <li><Mail aria-hidden="true" /><div><strong>Email</strong><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div></li>
                <li><WhatsAppIcon /><div><strong>Phone / WhatsApp</strong><a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${siteConfig.phone}`}>{siteConfig.phone}</a></div></li>
              </ul>
            </div>
            <Button href="/services" variant="ghost" className="cx-mt">Explore services</Button>
          </div>
          <div className="cx-form-card">
            <EnquiryForm email={siteConfig.email} serviceInterest="sales" />
          </div>
        </div>
      </section>
    </main>
  );
}
