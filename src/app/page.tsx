import { EnterpriseHero } from "@/components/home/EnterpriseHero";
import { ExpertiseBar } from "@/components/home/ExpertiseBar";
import { CompanyIntroSection } from "@/components/home/CompanyIntroSection";
import { SectorsSection } from "@/components/home/SectorsSection";
import { CapabilitiesPortfolioSection } from "@/components/home/CapabilitiesPortfolioSection";
import { OperationsSection } from "@/components/home/OperationsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { PartnersCredentialsSection } from "@/components/home/PartnersCredentialsSection";
import { LeadershipPreviewSection } from "@/components/home/LeadershipPreviewSection";
import { EnquirySection } from "@/components/home/EnquirySection";

export default function HomePage() {
  return (
    <main id="home" className="w-full bg-[#faf9f5]">
      {/* A. Clean header + editorial hero + open animated service visual */}
      <EnterpriseHero />

      {/* B. Existing partner/network strip */}
      <ExpertiseBar />

      {/* C. Company introduction with three concise supporting principles */}
      <CompanyIntroSection />

      {/* D. Image-led sectors showcase */}
      <SectorsSection />

      {/* E. Services introduction + accessible category tabs + substantial split-layout service content */}
      <CapabilitiesPortfolioSection />

      {/* F. Operations / technology explanation with a large visual area */}
      <OperationsSection />

      {/* G. Editorial testimonial composition using original quotations */}
      <TestimonialsSection />

      {/* H. Memberships using the supplied BASIS/BACCO assets */}
      <PartnersCredentialsSection />

      {/* I. Leadership using existing confirmed profiles/portraits */}
      <LeadershipPreviewSection />

      {/* J. Large closing contact composition and redesigned footer */}
      <EnquirySection />
    </main>
  );
}
