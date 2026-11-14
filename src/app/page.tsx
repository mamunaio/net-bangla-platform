import { EnterpriseHero } from "@/components/home/EnterpriseHero";
import { ExpertiseBar } from "@/components/home/ExpertiseBar";
import { CompanyIntroSection } from "@/components/home/CompanyIntroSection";
import { PartnerSuccessSection } from "@/components/home/PartnerSuccessSection";
import { AchievementsSection } from "@/components/home/AchievementsSection";
import { CorporateVideoSection } from "@/components/home/CorporateVideoSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { PartnersCredentialsSection } from "@/components/home/PartnersCredentialsSection";

export default function HomePage() {
  return (
    <main id="main-content" className="w-full bg-[#faf9f5]">
      {/* 1. Header + Hero */}
      <EnterpriseHero />

      {/* 2. Client & Technology Affiliations Marquee */}
      <ExpertiseBar />

      {/* 3. Why Choose Us: Executive Bento & Capabilities Matrix */}
      <CompanyIntroSection />

      {/* 4. Choose Net Bangla LTD - Your Partner for Success */}
      <PartnerSuccessSection />

      {/* 5. Our Trusted Achievements & Strategic CX Operations Hub */}
      <AchievementsSection />

      {/* 6. Corporate Film: Empowering business with our Expertise Service */}
      <CorporateVideoSection />

      {/* 7. Client Testimonials: What Our Customers Say */}
      <TestimonialsSection />

      {/* 8. Proud Member of: BASIS, BTRC, BACCO */}
      <PartnersCredentialsSection />
    </main>
  );
}
