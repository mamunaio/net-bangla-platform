import type { Metadata } from "next";
import { Suspense } from "react";
import { readEditorPage } from "@/lib/page-editor";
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

/** The editor's published text, shown in the standard home hero design. */
async function HomeHero() {
  const { published } = await readEditorPage("home");
  return published ? <Hero content={published} /> : <Hero />;
}

export default function HomePage() {
  return (
    <main id="home" className="cx-page">
      <Suspense fallback={<Hero />}><HomeHero /></Suspense>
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
