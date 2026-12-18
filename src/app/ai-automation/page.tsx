import type { Metadata } from "next";
import Image from "next/image";
import { Cable, ChartNoAxesCombined, Code2, Database, Layers3, ShieldCheck, Smartphone, Sun, Workflow } from "lucide-react";

import { EnquiryForm } from "@/app/about/enquiry-form";
import { ClientLogos } from "@/components/corporate/HomeSections";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { HeroPhoto } from "@/components/ui/HeroPhoto";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/content/site";

const path = "/ai-automation";
const title = "AI Automation & Enterprise ERP | Net Bangla Ltd";
const description = "Connect ERP, AI-assisted workflows, industrial telemetry, and business applications. Net Bangla helps plan, implement, and support automation for enterprise operations.";
const photo = {
  url: "/partner-success/cx-workspace.jpg",
  width: 2000,
  height: 1333,
  alt: "Colleagues reviewing information at a workstation",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: siteConfig.name, type: "website", images: [photo] },
  twitter: { card: "summary_large_image", title, description, images: [photo] },
};

const services = [
  { name: "Enterprise ERP", icon: Layers3, description: "Bring multi-branch accounting, inventory, procurement, and HR into a shared system. Define approvals and reporting around how each branch operates." },
  { name: "Process Automation", icon: Workflow, description: "Automate repetitive approvals, document routing, and data entry. Use AI where it can assist with classification or extraction, with human review for exceptions." },
  { name: "Custom Web Software", icon: Code2, description: "Build internal tools, customer portals, and web applications around your workflows. Scope access controls, deployment, and integrations from the start." },
  { name: "API Integration", icon: Cable, description: "Connect accounting, payment, verification, and government systems through approved APIs. Agree on reconciliation, permissions, and how to handle failures before launch." },
  { name: "Solar Automation", icon: Sun, description: "Bring inverter output, battery status, and fault alerts into one view. Plan SCADA, Modbus, or MQTT connectivity around your site equipment." },
  { name: "Cybersecurity", icon: ShieldCheck, description: "Review access, logging, and recovery practices. Define a clear scope for authorized security assessments and prioritize remediation with your team." },
  { name: "Mobile App Development", icon: Smartphone, description: "Build iOS and Android apps for customers or field teams. Scope offline data capture, synchronization, secure sign-in, and device permissions to the deployment." },
];

const stages = [
  { title: "Map your workflow", description: "Document the current process, connected systems, and points where people need to review or approve work." },
  { title: "Pilot the highest-value step", description: "Test one workflow with representative data. Agree on what success looks like and how exceptions will be handled." },
  { title: "Deploy and hand over", description: "Roll out in stages, document operating procedures, and agree on monitoring, support, and recovery responsibilities." },
];

const faqs = [
  { question: "Can you work with our existing ERP or software?", answer: "Yes. We start by reviewing the APIs, exports, and access options available in your current tools. That helps determine what can be integrated and what changes would be needed." },
  { question: "Where does AI fit into the workflow?", answer: "AI can help classify incoming requests, extract information from documents, or draft summaries. We define when a person must review the result and when a deterministic rule is a better fit." },
  { question: "Can you start with a single department or site?", answer: "Yes. A pilot can cover one workflow, branch, or site so you can assess the result before planning a wider rollout." },
  { question: "What should we provide for a quotation?", answer: "Share the workflow you want to improve, the systems and data it uses, the number of users or sites involved, and your target timeline." },
];

const flow = [
  { label: "Business systems", description: "ERP, APIs, and site equipment", icon: Database },
  { label: "Automation and review", description: "Rules, AI assistance, and approvals", icon: Workflow },
  { label: "Operational visibility", description: "Status, exceptions, and reports", icon: ChartNoAxesCombined },
];

export default function AiAutomationPage() {
  return (
    <main className="cx-page" id="ai-automation-page">
      <PageHero
        titlePrefix="Enterprise ERP &"
        titleHighlight="AI Automation"
        description={description}
        breadcrumbs={[{ label: "AI Automation" }]}
        primaryCta={{ label: "Explore solutions", href: "#automation-solutions" }}
        secondaryCta={{ label: "Request a quotation", href: "#automation-enquiry" }}
        visual={
          <>
            <HeroPhoto src={photo.url} alt={photo.alt} width={photo.width} height={photo.height} />
            <div className="cx-hero-flow">
              <h2>How your systems connect</h2>
              <ol>
                {flow.map(({ label, description, icon: Icon }) => (
                  <li key={label}>
                    <span className="cx-hero-flow-icon"><Icon aria-hidden="true" /></span>
                    <div>
                      <strong>{label}</strong>
                      <p>{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </>
        }
      />

      <ClientLogos />

      <section id="automation-solutions" aria-labelledby="automation-solutions-heading" className="cx-section">
        <div className="cx-wrap">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">Solutions</span>
              <h2 id="automation-solutions-heading" className="cx-title">Enterprise <em>solutions.</em></h2>
            </div>
          </div>
          <ul className="cx-caps" data-count={services.length}>
            {services.map(({ name, description, icon: Icon }) => (
              <li key={name}>
                <div className="cx-card cx-cap">
                  <span className="cx-card-icon"><Icon aria-hidden="true" /></span>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cx-section cx-section-alt" aria-labelledby="automation-delivery-heading">
        <div className="cx-wrap cx-split">
          <div className="cx-split-media">
            <Image src="/home/meeting-main.jpg" alt="Team members discussing a project plan in a meeting" width={2000} height={1333} sizes="(max-width: 980px) 100vw, 560px" />
          </div>
          <div>
            <span className="cx-eyebrow">Delivery</span>
            <h2 id="automation-delivery-heading" className="cx-title">From workflow to <em>rollout.</em></h2>
            <ol className="cx-vsteps">
              {stages.map(({ title, description }, index) => (
                <li key={title}>
                  <span className="cx-vstep-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="cx-section" aria-labelledby="automation-faq-heading">
        <div className="cx-wrap cx-narrow">
          <div className="cx-head">
            <div>
              <span className="cx-eyebrow">FAQ</span>
              <h2 id="automation-faq-heading" className="cx-title">Frequently asked <em>questions.</em></h2>
            </div>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section id="automation-enquiry" className="cx-section cx-section-alt" aria-labelledby="automation-enquiry-heading">
        <div className="cx-wrap cx-contact">
          <div>
            <span className="cx-eyebrow">Quotation</span>
            <h2 id="automation-enquiry-heading" className="cx-title">Get an <em>automation proposal.</em></h2>
            <p className="cx-lead">Share the workflow, systems, and timeline you have in mind so we can discuss the scope and prepare a quotation.</p>
            <div className="cx-btn-row">
              <Button href="tel:+8801970711632" variant="white">Call us</Button>
              <Button href="https://wa.me/8801970711632" variant="ghost">WhatsApp</Button>
            </div>
          </div>
          <div className="cx-form-card">
            <EnquiryForm email={siteConfig.email} projectServices={services.map(({ name }) => name)} />
          </div>
        </div>
      </section>
    </main>
  );
}
