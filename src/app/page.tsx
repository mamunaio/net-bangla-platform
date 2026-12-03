import type { Metadata } from "next";
import React from "react";
import { Hero } from "@/components/home/Hero";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { Stats } from "@/components/home/Stats";
import { Capabilities } from "@/components/home/Capabilities";
import { WorkstationFloor } from "@/components/home/WorkstationFloor";
import { IndustriesMarquee } from "@/components/home/IndustriesMarquee";
import { Testimonials } from "@/components/home/Testimonials";
import { Accountability } from "@/components/home/Accountability";
import { ContactCta } from "@/components/home/ContactCta";

import { successStories } from "@/content/success-stories";

const featuredNames = new Set([
  "Marc Zaragoza", "Dr. Duke Chowdhury", "Thuy Doan", "Mahfuz Chanchal",
  "Prasad Siriwardena", "NESCO, Bogura", "BGMEA",
  "Bangladesh Submarine Cable Company Limited (BSCCL)",
]);

const featuredReviews = successStories.filter(({ name }) => featuredNames.has(name)).map(({ name, role, quote, rating }) => ({
  name, role, quote, rating,
  initials: name.match(/[A-Z]/g)?.slice(0, 2).join("") ?? name.slice(0, 2),
  verified: false,
}));

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <main id="home">
      <Hero />
      <LogoMarquee />
      <Stats />
      <Capabilities />
      <WorkstationFloor />
      <IndustriesMarquee />
      <Testimonials additionalItems={featuredReviews} autoplayDelay={2500} />
      <Accountability />
      <ContactCta />
    </main>
  );
}
