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

const partners = [
  { name: "Absolute Reports", image: "absolute-reports.webp" },
  { name: "Serimag", image: "serimag.webp" },
  { name: "CMC", image: "cmc.png" },
  { name: "Infobip", image: "infobip.webp" },
  { name: "elitbuzz", image: "elitbuzz.webp" },
  { name: "AllGoVision", image: "allgovision.webp" },
  { name: "Techshino", image: "techshino.webp" },
];

const associations = [
  { name: "Bangladesh Association of Software and Information Services (BASIS)", image: "basis.webp" },
  { name: "Bangladesh Association of Contact Center and Outsourcing (BACCO)", image: "bacco.webp" },
];

export default function TechnologyPartnersPage() {
  return (
    <main id="technology-partners-page" className="services-division">
      <PageHero
        titlePrefix="Technology partners"
        titleHighlight="and associations"
        description={description}
        breadcrumbs={[{ label: "Technology Partners" }]}
        primaryCta={{ label: "Request a meeting", href: "#partner-enquiry" }}
        secondaryCta={{ label: "View partners", href: "#partner-directory" }}
      />

      <section id="partner-directory" className="w services-section scroll-mt-24" aria-labelledby="technology-partners-heading">
        {[{ id: "technology-partners-heading", title: "Technology partners", items: partners }, { id: "industry-associations-heading", title: "Industry associations", items: associations }].map(({ id, title, items }) => (
          <section key={id} aria-labelledby={id} className="mb-10 last:mb-0">
            <h2 id={id} className="division-heading t2 display">{title}</h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
              {items.map(({ name, image }) => (
                <li key={name} className="hover-panel min-w-0 rounded-[22px] border border-[var(--line)] bg-white/[0.05] p-3 sm:p-4">
                  <div className="relative h-20 rounded-xl bg-white sm:h-24">
                    <Image src={`/technology-partners/${image}`} alt="" fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 45vw" className="object-contain p-2" />
                  </div>
                  <p className="mt-3 text-sm font-semibold leading-snug text-[#dce4ff]">{name}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>

      <Stats heading="Our achievements" />

      <section id="partner-enquiry" className="w services-section scroll-mt-24" aria-labelledby="partner-enquiry-heading">
        <div className="grid gap-7 rounded-[30px] border border-[#8199ff4d] bg-gradient-to-br from-[#202c68] to-[#0c1437] p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
          <div className="min-w-0">
            <h2 id="partner-enquiry-heading" className="t2 display">Discuss <span>your requirements.</span></h2>
            <p className="mt-4 max-w-md leading-relaxed text-[#dce4ff]">Tell us about your project and where you need technology or outsourcing support. Include your availability if you would like to arrange a meeting.</p>
            <Button href="tel:+8801970711632" variant="ghost" className="mt-6">Call {siteConfig.phone}</Button>
          </div>
          <EnquiryForm email={siteConfig.email} />
        </div>
      </section>
    </main>
  );
}
