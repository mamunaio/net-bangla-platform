import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";

import { EnquiryForm } from "@/app/about/enquiry-form";
import { WhatsAppIcon } from "@/components/corporate/BrandIcons";
import { Button } from "@/components/ui/Button";
import { HeroPhoto } from "@/components/ui/HeroPhoto";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/content/site";

const path = "/contact";
const title = "Contact Net Bangla Limited";
const description = "Talk to Net Bangla about your project. We provide business process outsourcing and systems integration for corporate, industrial, and institutional clients in Bangladesh and abroad.";
const intro = "Connect with Net Bangla to discuss your business and technology requirements. We provide comprehensive solutions in Business Process Outsourcing (BPO), Customer Experience (CX), Contact Center, Finance & Accounting, IT & Software Development, ERP, AI & Automation, Data Analytics, Systems Integration, Telecommunications, IT Infrastructure, Safety & Security, Engineering, Power Solutions, and Renewable Energy (Solar EPC) for corporate, industrial, government, and institutional clients in Bangladesh and international markets.";
const dhakaMap = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.5847703433524!2d90.44144759999999!3d23.7621822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c728a2cb8e87%3A0x13c5225ae5daf18e!2sNET%20BANGLA%20LIMITED!5e0!3m2!1sen!2sbd!4v1708335589310!5m2!1sen!2sbd";
const directions = "https://www.google.com/maps/search/?api=1&query=NET+BANGLA+LIMITED+Aftabnagar+Dhaka";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: siteConfig.name, type: "website" },
};

export default function ContactPage() {
  const [office] = siteConfig.footer.locations;
  const phoneHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "").replace(/^\+8800/, "+880")}`;

  return (
    <main id="contact-page" className="cx-page">
      <PageHero
        badge="Talk to Net Bangla About Your Project"
        titlePrefix="Let’s discuss"
        titleHighlight="your project"
        description={intro}
        breadcrumbs={[{ label: "Contact" }]}
        primaryCta={{ label: "Send a message", href: "#contact-enquiry" }}
        secondaryCta={{ label: "View office location", href: "#contact-offices" }}
        visual={
          <>
            <HeroPhoto src="/hero/header-bg1.jpg" alt="Net Bangla client advisor on a call with a tablet in hand" width={1920} height={1280} />
            <div className="cx-hero-contact">
              <h2>Get in touch</h2>
              <p>Tell us about your objectives, or ask to arrange a short meeting with our team.</p>
              <a href={`mailto:${siteConfig.email}`}><Mail aria-hidden="true" />{siteConfig.email}</a>
              <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${siteConfig.phone}`}><WhatsAppIcon />{siteConfig.phone}</a>
            </div>
          </>
        }
      />

      <section id="contact-offices" className="cx-section" aria-labelledby="contact-offices-title">
        <div className="cx-wrap">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">Offices</span>
              <h2 id="contact-offices-title" className="cx-title">Our offices.</h2>
            </div>
          </div>
          <div className="cx-office-grid">
            <div className="cx-card cx-office">
              <span className="cx-card-icon"><MapPin aria-hidden="true" /></span>
              <h3>Bangladesh office</h3>
              <p>{office.address}</p>
              <a className="cx-link" href={directions}>Get directions ↗</a>
            </div>
            <div className="cx-map">
              <iframe
                title="Google Maps location of Net Bangla Limited in Dhaka"
                src={dhakaMap}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <section id="contact-enquiry" className="cx-section cx-section-alt" aria-labelledby="contact-enquiry-title">
        <div className="cx-wrap cx-contact">
          <div>
            <span className="cx-eyebrow">Enquiry</span>
            <h2 id="contact-enquiry-title" className="cx-title">Send us a message.</h2>
            <p className="cx-lead">Choose the service you’re interested in and tell us how we can help. If you’d like a meeting, let us know when you’re available.</p>
            <div className="cx-btn-row">
              <Button href={siteConfig.whatsapp} variant="white">WhatsApp</Button>
              <Button href={phoneHref} variant="ghost">Call us</Button>
            </div>
          </div>
          <div className="cx-form-card">
            <EnquiryForm email={siteConfig.email} serviceInterest="contact" />
          </div>
        </div>
      </section>
    </main>
  );
}
