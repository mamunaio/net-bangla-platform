import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { LeadershipSection } from "@/components/about/LeadershipSection";
import { MissionVisionSection } from "@/components/about/MissionVisionSection";
import { CertificationsSection } from "@/components/about/CertificationsSection";
import { WhyChooseUsSection } from "@/components/about/WhyChooseUsSection";
import { RequirementFormSection } from "@/components/about/RequirementFormSection";

export const metadata: Metadata = {
  title: "About Us — Executive Leadership, Vision & Accreditations | Net Bangla Limited",
  description:
    "Learn about Net Bangla Limited — our executive leadership, mission, vision, certified credentials (BTRC, BASIS, BACCO), and enterprise BPO capabilities in Bangladesh and globally.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <main id="about-page" className="w-full bg-[#faf9f5]">
      {/* 1. About Hero & Company Overview with Partner Ecosystem */}
      <AboutHero />

      {/* 2. Executive Leadership ("Our Valuable Team Members" - CEO & CTO) */}
      <LeadershipSection />

      {/* 3. Mission, Vision & Trusted Achievements Counter Grid */}
      <MissionVisionSection />

      {/* 4. Institutional Certifications & Sovereign Governance (BASIS, BACCO, BTRC) */}
      <CertificationsSection />

      {/* 5. Why Choose Us / Ready To Grow Operations Collage & Consultation */}
      <WhyChooseUsSection />

      {/* 6. Send us Your Requirement Proposal Form */}
      <RequirementFormSection />
    </main>
  );
}
