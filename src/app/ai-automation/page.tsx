import type { Metadata } from "next";
import Image from "next/image";
import { Cable, ChartNoAxesCombined, Code2, Database, Layers3, ShieldCheck, Smartphone, Sun, Workflow } from "lucide-react";

import { EnquiryForm } from "@/app/about/enquiry-form";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { GlassCard } from "@/components/ui/GlassCard";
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
    <main className="services-division" id="ai-automation-page">
      <PageHero
        titlePrefix="Enterprise ERP &"
        titleHighlight="AI Automation"
        description={description}
        breadcrumbs={[{ label: "AI Automation" }]}
        primaryCta={{ label: "Explore solutions", href: "#automation-solutions" }}
        secondaryCta={{ label: "Request a quotation", href: "#automation-enquiry" }}
        visual={
          <GlassCard className="w-full max-w-[30rem] p-5 sm:p-7">
            <h2 className="display mb-4 text-xl font-bold">How your systems connect</h2>
            <ol className="grid gap-3">
              {flow.map(({ label, description, icon: Icon }) => (
                <li key={label} className="flex items-center gap-3 rounded-2xl border border-[var(--line)] bg-[#080f27] p-3 sm:p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#4d6bff26] text-[#b5c6ff]"><Icon size={20} aria-hidden="true" /></span>
                  <div>
                    <strong className="text-white">{label}</strong>
                    <p className="mt-1 text-sm text-[#b5c0e2]">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </GlassCard>
        }
      />

      <LogoMarquee />

      <section id="automation-solutions" aria-labelledby="automation-solutions-heading" className="w services-section scroll-mt-24">
        <div className="division-heading">
          <h2 id="automation-solutions-heading" className="t2 display">Enterprise <span>solutions.</span></h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ name, description, icon: Icon }, index) => (
            <GlassCard key={name} className={`hover-panel min-w-0 p-5 sm:p-7 ${index === services.length - 1 ? "sm:col-span-2 lg:col-span-3" : ""}`}>
              <span className="mb-4 grid size-11 place-items-center rounded-xl border border-[#8199ff40] bg-[#8199ff14] text-[#b5c6ff]">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="display text-xl font-bold text-white">{name}</h3>
              <p className="mt-2 max-w-3xl leading-relaxed text-[#b5c0e2]">{description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="services-section border-y border-[var(--line)]" aria-labelledby="automation-delivery-heading">
        <div className="w grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="hover-media relative aspect-[4/3] overflow-hidden rounded-[30px] border border-[var(--line)]">
            <Image src={photo.url} alt={photo.alt} fill sizes="(min-width: 1024px) 50vw, 92vw" className="object-cover object-[70%_center]" />
          </div>
          <div className="min-w-0">
            <h2 id="automation-delivery-heading" className="t2 display">From workflow to <span>rollout.</span></h2>
            <ol className="mt-6 space-y-4">
              {stages.map(({ title, description }) => (
                <li key={title} className="border-l-2 border-[#8199ff80] pl-4">
                  <h3 className="display text-lg font-bold text-white">{title}</h3>
                  <p className="mt-1 leading-relaxed text-[#b5c0e2]">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="services-section division-faq" aria-labelledby="automation-faq-heading">
        <div className="w">
          <div className="division-heading">
            <h2 id="automation-faq-heading" className="t2 display">Frequently asked <span>questions.</span></h2>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section id="automation-enquiry" className="w services-section scroll-mt-24" aria-labelledby="automation-enquiry-heading">
        <div className="grid gap-7 rounded-[30px] border border-[#8199ff4d] bg-gradient-to-br from-[#202c68] to-[#0c1437] p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
          <div className="min-w-0">
            <h2 id="automation-enquiry-heading" className="t2 display">Get an <span>automation proposal.</span></h2>
            <p className="mt-4 max-w-md leading-relaxed text-[#dce4ff]">Share the workflow, systems, and timeline you have in mind so we can discuss the scope and prepare a quotation.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="tel:+8801970711632" variant="white">Call us</Button>
              <Button href="https://wa.me/8801970711632" variant="ghost">WhatsApp</Button>
            </div>
          </div>
          <EnquiryForm email={siteConfig.email} projectServices={services.map(({ name }) => name)} />
        </div>
      </section>
    </main>
  );
}
