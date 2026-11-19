"use client";

import React, { useRef, useState } from "react";
import { IconLibrary } from "@/components/home/IconLibrary";
import { HeroSection } from "@/components/home/HeroSection";
import { OperationsSection } from "@/components/home/OperationsSection";
import { ExpertiseSection, SERVICES_MAP } from "@/components/home/ExpertiseSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { TrustSection } from "@/components/home/TrustSection";
import { TrackRecordSection } from "@/components/home/TrackRecordSection";
import { DeliverySection } from "@/components/home/DeliverySection";
import { FacilitySection } from "@/components/home/FacilitySection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { GovernanceSection } from "@/components/home/GovernanceSection";
import { ContactSection, ContactSectionRef } from "@/components/home/ContactSection";
import { HomeDialog, DialogType } from "@/components/home/HomeDialog";

export default function HomePage() {
  const [dialogState, setDialogState] = useState<DialogType>(null);
  const contactRef = useRef<ContactSectionRef>(null);

  const handleDownloadProfile = () => {
    const link = document.createElement("a");
    link.href = "/home/Net-Bangla-Business-Profile-2025.pdf";
    link.download = "Net-Bangla-Business-Profile-2025.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleOpenService = (serviceKey: string) => {
    const service = SERVICES_MAP[serviceKey];
    if (service) {
      setDialogState({ type: "service", service });
    }
  };

  const handleDiscussService = (serviceName: string) => {
    contactRef.current?.setService(serviceName);
    contactRef.current?.setMessage(`I would like to discuss ${serviceName} for our business.`);
    contactRef.current?.scrollIntoView();
    contactRef.current?.focusName();
  };

  const handleSelectIndustry = (industryName: string) => {
    contactRef.current?.setMessage(
      `I would like to explore your services for our ${industryName} business.`
    );
    contactRef.current?.scrollIntoView();
    contactRef.current?.focusName();
  };

  const handleScheduleVisit = () => {
    contactRef.current?.setService("Facility visit");
    contactRef.current?.setMessage(
      "I would like to arrange a visit to your Aftabnagar facility."
    );
    contactRef.current?.scrollIntoView();
    contactRef.current?.focusName();
  };

  const handleOpenCertificate = (certKey: "basis" | "bacco") => {
    setDialogState({ type: "certificate", certKey });
  };

  const handleInquiryMessage = (message: string) => {
    contactRef.current?.setMessage(message);
    contactRef.current?.scrollIntoView();
    contactRef.current?.focusName();
  };

  const handleDraftReady = (draft: {
    subject: string;
    body: string;
    mailto: string;
  }) => {
    setDialogState({
      type: "draft",
      subject: draft.subject,
      body: draft.body,
      mailto: draft.mailto,
    });
  };

  return (
    <>
      <IconLibrary />

      <main id="main" className="min-h-screen">
        {/* 1. Hero & Ecosystem Partners */}
        <HeroSection onDownloadProfile={handleDownloadProfile} />

        {/* 2. Operations & Facility Scale */}
        <OperationsSection />

        {/* 3. Specialist Teams & Capabilities */}
        <ExpertiseSection onOpenService={handleOpenService} />

        {/* 4. Industries & Sectors */}
        <IndustriesSection onSelectIndustry={handleSelectIndustry} />

        {/* 5. Built on Trust & Values */}
        <TrustSection onDownloadProfile={handleDownloadProfile} />

        {/* 6. Track Record & Stats */}
        <TrackRecordSection />

        {/* 7. How We Support & Responsive Delivery Hotline */}
        <DeliverySection onOpenService={handleOpenService} />

        {/* 8. Inside Net Bangla - Facility Tour Video */}
        <FacilitySection onScheduleVisit={handleScheduleVisit} />

        {/* 9. Client Perspectives (Testimonials Slider) */}
        <TestimonialsSection />

        {/* 10. Governance & Accountability (Certificates) */}
        <GovernanceSection
          onOpenCertificate={handleOpenCertificate}
          onInquiry={handleInquiryMessage}
        />

        {/* 11. Start a Conversation / Enquiry Form */}
        <ContactSection
          ref={contactRef}
          onDraftReady={handleDraftReady}
        />
      </main>

      {/* Accessible Interactive Dialog Modal */}
      <HomeDialog
        dialogState={dialogState}
        onClose={() => setDialogState(null)}
        onDiscussService={handleDiscussService}
      />
    </>
  );
}
