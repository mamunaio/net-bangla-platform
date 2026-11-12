import { EnterpriseHero } from "@/components/home/EnterpriseHero";
import { ExpertiseBar } from "@/components/home/ExpertiseBar";
import { CompanyIntroSection } from "@/components/home/CompanyIntroSection";
import { CapabilitiesPortfolioSection } from "@/components/home/CapabilitiesPortfolioSection";
import { SectorsSection } from "@/components/home/SectorsSection";
import { OperationsSection } from "@/components/home/OperationsSection";
import { AiEditorialSection } from "@/components/home/AiEditorialSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { PartnersCredentialsSection } from "@/components/home/PartnersCredentialsSection";
import { LeadershipPreviewSection } from "@/components/home/LeadershipPreviewSection";
import { EnquirySection } from "@/components/home/EnquirySection";

export default function HomePage() {
  return (
    <main id="home" className="w-full">
      {/* Hero Section */}
      <EnterpriseHero />

      {/* Expertise Strip */}
      <ExpertiseBar />

      {/* 01 / THE COMPANY */}
      <CompanyIntroSection />

      {/* 02 / OUR CAPABILITIES */}
      <CapabilitiesPortfolioSection />

      {/* 03 / SECTORS WE SERVE */}
      <SectorsSection />

      {/* 04 / THE WAY WE WORK */}
      <OperationsSection />

      {/* 05 / INTELLIGENT TRANSFORMATION */}
      <AiEditorialSection />

      {/* 06 / CLIENT PERSPECTIVES */}
      <TestimonialsSection />

      {/* 07 / PROFESSIONAL NETWORK */}
      <PartnersCredentialsSection />

      {/* 08 / LEADERSHIP */}
      <LeadershipPreviewSection />

      {/* 09 / START A CONVERSATION */}
      <EnquirySection />
    </main>
  );
}
