import type { Metadata } from "next";
import { MapPin } from "lucide-react";

import { EnquiryForm } from "@/app/about/enquiry-form";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/content/site";

const path = "/contact";
const title = "Contact Net Bangla Limited";
const description = "Talk to Net Bangla about your project. We provide business process outsourcing and systems integration for corporate, industrial, and institutional clients in Bangladesh and abroad.";
const dhakaMap = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.5847703433524!2d90.44144759999999!3d23.7621822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c728a2cb8e87%3A0x13c5225ae5daf18e!2sNET%20BANGLA%20LIMITED!5e0!3m2!1sen!2sbd!4v1708335589310!5m2!1sen!2sbd";
const directions = "https://www.google.com/maps/search/?api=1&query=NET+BANGLA+LIMITED+Aftabnagar+Dhaka";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: siteConfig.name, type: "website" },
};

export default function ContactPage() {
  const phoneHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "").replace(/^\+8800/, "+880")}`;

  return (
    <main id="contact-page" className="services-division">
      <PageHero
        titlePrefix="Let’s discuss"
        titleHighlight="your project"
        description={description}
        breadcrumbs={[{ label: "Contact" }]}
        primaryCta={{ label: "Send a message", href: "#contact-enquiry" }}
        secondaryCta={{ label: "View office locations", href: "#contact-offices" }}
        visual={
          <GlassCard className="w-full max-w-[30rem] p-5 sm:p-7">
            <h2 className="display text-xl font-bold text-white">Get in touch</h2>
            <p className="mt-3 leading-relaxed text-[#b5c0e2]">Tell us about your objectives, or ask to arrange a short meeting with our team.</p>
            <div className="mt-5 grid gap-3">
              <a className="w-fit max-w-full break-all font-semibold text-[#dce4ff] underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <a className="w-fit font-semibold text-[#dce4ff] underline" href={phoneHref}>{siteConfig.phone}</a>
            </div>
          </GlassCard>
        }
      />

      <section id="contact-offices" className="w services-section scroll-mt-28" aria-labelledby="contact-offices-title">
        <h2 id="contact-offices-title" className="division-heading t2 display">Our <span>offices.</span></h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.footer.locations.map(({ name, address }) => (
            <GlassCard key={name} className="hover-panel min-w-0 p-5 sm:p-7">
              <MapPin size={21} aria-hidden="true" className="mb-3 text-[#b5c6ff]" />
              <h3 className="display text-xl font-bold text-white">{name === "Bangladesh" ? "Bangladesh office" : name}</h3>
              <p className="mt-2 leading-relaxed text-[#b5c0e2]">{address}</p>
              {name === "Bangladesh" && <a className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#bbcbff] underline" href={directions}>Get directions ↗</a>}
              {name === "Denmark office" && <p className="mt-4 text-sm text-[#dce4ff]">Contact: Kazi Hossain Rony</p>}
              {name === "Canada office" && <a className="mt-4 inline-flex min-h-11 max-w-full items-center break-all text-sm font-semibold text-[#bbcbff] underline" href="mailto:sazzad@styaconsulting.ca">sazzad@styaconsulting.ca</a>}
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="contact-enquiry" className="w services-section scroll-mt-28" aria-labelledby="contact-enquiry-title">
        <div className="grid gap-7 rounded-[30px] border border-[#8199ff4d] bg-gradient-to-br from-[#202c68] to-[#0c1437] p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:p-12">
          <div className="min-w-0">
            <h2 id="contact-enquiry-title" className="t2 display">Send us <span>a message.</span></h2>
            <p className="mt-4 max-w-md leading-relaxed text-[#dce4ff]">Choose the service you’re interested in and tell us how we can help. If you’d like a meeting, let us know when you’re available.</p>
            <Button href={phoneHref} variant="ghost" className="mt-6">Call us</Button>
          </div>
          <EnquiryForm email={siteConfig.email} serviceInterest="contact" />
        </div>
      </section>
      <section className="w pb-14 sm:pb-20" aria-label="Dhaka office map">
        <div className="overflow-hidden rounded-[24px] border border-[var(--line)] bg-[#0b1028]">
          <iframe
            title="Google Maps location of Net Bangla Limited in Dhaka"
            src={dhakaMap}
            className="block h-72 w-full border-0 sm:h-96"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>
    </main>
  );
}
