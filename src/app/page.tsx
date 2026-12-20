import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import {
  ActionBand,
  AiProcess,
  AiSpotlight,
  ClientLogos,
  ClientQuotes,
  Credentials,
  Industries,
  KeyFigures,
  ServiceAreas,
  WhyNetBangla,
} from "@/components/corporate/HomeSections";
import { ContactSection } from "@/components/corporate/ContactSection";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <main id="home" className="cx-page">
      <Hero />
      <AiSpotlight />
      <AiProcess />
      <ClientLogos />
      <KeyFigures />
      <ServiceAreas />
      <WhyNetBangla />
      <Industries />
      <ClientQuotes reviews={siteConfig.testimonials.items} />
      <Credentials />
      <ActionBand />
      <ContactSection />
    </main>
  );
}
