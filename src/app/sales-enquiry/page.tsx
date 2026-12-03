import type { Metadata } from "next";
import { MapPin } from "lucide-react";

import { EnquiryForm } from "@/app/about/enquiry-form";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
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
  const offices = siteConfig.footer.locations.filter(({ name }) => /bangladesh|canada/i.test(name));

  return (
    <main id="sales-enquiry-page" className="services-division">
      <PageHero
        titlePrefix="Sales"
        titleHighlight="Enquiry"
        description={description}
        breadcrumbs={[{ label: "Sales Enquiry" }]}
        primaryCta={{ label: "Send an enquiry", href: "#sales-enquiry-form" }}
        visual={
          <GlassCard className="w-full max-w-[30rem] p-5 sm:p-7">
            <h2 className="display text-xl font-bold text-white">Get in touch</h2>
            <ul className="mt-4 space-y-4">
              {offices.map(({ name, address }) => (
                <li key={name} className="flex gap-3 border-b border-[var(--line)] pb-4">
                  <MapPin size={19} aria-hidden="true" className="mt-1 shrink-0 text-[#b5c6ff]" />
                  <div>
                    <h3 className="font-semibold text-white">{name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#b5c0e2]">{address}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a className="font-semibold text-[#dce4ff] underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <a className="font-semibold text-[#dce4ff] underline" href="tel:+8801970711632">{siteConfig.phone}</a>
            </div>
          </GlassCard>
        }
      />

      <section id="sales-enquiry-form" className="w services-section scroll-mt-24" aria-labelledby="sales-enquiry-heading">
        <div className="grid gap-7 rounded-[30px] border border-[#8199ff4d] bg-gradient-to-br from-[#202c68] to-[#0c1437] p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:p-12">
          <div className="min-w-0">
            <h2 id="sales-enquiry-heading" className="t2 display">How can we <span>help?</span></h2>
            <p className="mt-4 max-w-md leading-relaxed text-[#dce4ff]">Choose a service and share any questions about your requirements. Our team will follow up by email.</p>
            <Button href="/services" variant="ghost" className="mt-6">Explore services</Button>
          </div>
          <EnquiryForm email={siteConfig.email} serviceInterest="sales" />
        </div>
      </section>
    </main>
  );
}
