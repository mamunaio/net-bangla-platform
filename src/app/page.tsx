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

export default function HomePage() {
  return (
    <main id="home">
      <Hero />
      <LogoMarquee />
      <Stats />
      <Capabilities />
      <WorkstationFloor />
      <IndustriesMarquee />
      <Testimonials />
      <Accountability />
      <ContactCta />
    </main>
  );
}
