import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { WhoWeAreSection } from "@/components/about/WhoWeAreSection";
import { MissionVisionSection } from "@/components/about/MissionVisionSection";
import { LeadershipSection } from "@/components/about/LeadershipSection";
import { CredentialsSection } from "@/components/about/CredentialsSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Net Bangla Limited — our mission, vision, executive leadership, and professional credentials across business process outsourcing and digital transformation.",
};

export default function AboutPage() {
  return (
    <main id="about-page" className="w-full">
      {/* About Hero */}
      <AboutHero />

      {/* Who We Are */}
      <WhoWeAreSection />

      {/* Mission & Vision */}
      <MissionVisionSection />

      {/* Our Leadership */}
      <LeadershipSection />

      {/* Credentials & Relationships */}
      <CredentialsSection />
    </main>
  );
}

