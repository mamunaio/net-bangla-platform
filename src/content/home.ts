/** Copy for the corporate home page. Facts and figures come from site.ts. */

export type ServiceAreaIcon =
  | "bpo"
  | "it"
  | "telecom"
  | "ai"
  | "security"
  | "data"
  | "finance"
  | "marketing"
  | "energy";

export type ServiceArea = {
  title: string;
  description: string;
  icon: ServiceAreaIcon;
  href: string;
  linkLabel: string;
  featured?: boolean;
};

export type AiUseCaseIcon = "assistant" | "documents" | "workflow" | "reporting" | "voice" | "knowledge";
export type AiSafeguardIcon = "oversight" | "access" | "audit" | "data";

export const homeContent = {
  aiSpotlight: {
    eyebrow: "Our focus · AI & Automation",
    title: "AI that works inside public services and enterprise operations",
    lead: "We build practical AI and automation for government institutions and enterprises — designed around your rules, your data and your people, and supported after go-live.",
    cta: { label: "Explore AI & Automation", href: "/ai-automation" },
    useCases: [
      {
        icon: "assistant",
        title: "Citizen & customer service assistants",
        description: "AI chat and contact center assistants that answer common questions and hand complex cases to trained staff.",
      },
      {
        icon: "documents",
        title: "Document & form processing",
        description: "Read applications, forms and records, extract the data and check it before it enters your systems.",
      },
      {
        icon: "workflow",
        title: "Workflow & approval automation",
        description: "Automate routine steps in files, approvals and back-office tasks so officers can focus on decisions.",
      },
      {
        icon: "reporting",
        title: "Reporting & dashboards",
        description: "Bring data from several systems together into clear reports and alerts for management.",
      },
      {
        icon: "voice",
        title: "AI voice agents",
        description: "Voice agents for hotlines and outbound calls, with call recordings and summaries for review.",
      },
      {
        icon: "knowledge",
        title: "Knowledge assistants",
        description: "Search policies, circulars and manuals in plain language and get answers with the source shown.",
      },
    ] as { icon: AiUseCaseIcon; title: string; description: string }[],
    safeguardsTitle: "Responsible AI, built for public accountability",
    safeguards: [
      {
        icon: "oversight",
        title: "Human oversight",
        description: "People review and approve sensitive actions, and every AI service has a human fallback.",
      },
      {
        icon: "access",
        title: "Role-based access",
        description: "Each user and AI agent sees and does only what its role allows.",
      },
      {
        icon: "audit",
        title: "Full audit trail",
        description: "Actions and decisions are logged so they can be reviewed at any time.",
      },
      {
        icon: "data",
        title: "Data handled to your policy",
        description: "Deployment and data storage are planned around your organization’s data and security rules.",
      },
    ] as { icon: AiSafeguardIcon; title: string; description: string }[],
  },
  aiProcess: {
    eyebrow: "How we deliver",
    title: "From first conversation to a running service",
    steps: [
      { title: "Assess", description: "We study your process, data and goals, and agree where AI adds real value." },
      { title: "Pilot", description: "A focused pilot on one service proves the results before wider rollout." },
      { title: "Deploy", description: "We integrate with your systems, train your team and go live in stages." },
      { title: "Support", description: "We monitor, improve and support the service as your needs grow." },
    ],
    cta: { label: "Plan an AI pilot", href: "#contact" },
  },
  logosHeading: "Trusted by organizations and industry bodies",
  servicesIntro: {
    eyebrow: "What we do",
    title: "Integrated technology, business services and infrastructure",
    lead: "One partner for the operations, technology and infrastructure your organization depends on.",
    cta: { label: "View all services", href: "/services" },
  },
  serviceAreas: [
    {
      title: "AI & Automation",
      description: "AI assistants, document processing and workflow automation for public services and enterprises.",
      icon: "ai",
      featured: true,
      href: "/ai-automation",
      linkLabel: "Explore AI automation",
    },
    {
      title: "BPO & Contact Center",
      description: "Inbound, outbound, chat and email support delivered by trained teams around the clock.",
      icon: "bpo",
      href: "/services/contact-center",
      linkLabel: "Explore contact center",
    },
    {
      title: "IT & Software Solutions",
      description: "Business applications, ERP and systems integration built around your operations.",
      icon: "it",
      href: "/services",
      linkLabel: "Explore services",
    },
    {
      title: "Telecom & Network Solutions",
      description: "Reliable technology and infrastructure support for businesses and telecom operators.",
      icon: "telecom",
      href: "/sales-enquiry",
      linkLabel: "Discuss your requirements",
    },
    {
      title: "Cyber Security",
      description: "Protection for your systems and data, with governance built into delivery.",
      icon: "security",
      href: "/sales-enquiry",
      linkLabel: "Discuss your requirements",
    },
    {
      title: "Data Analytics",
      description: "Data processing, dashboards and analysis that turn records into decisions.",
      icon: "data",
      href: "/services/data-back-office",
      linkLabel: "Explore data services",
    },
    {
      title: "Finance & Accounting",
      description: "Accurate back-office support for accounts, payroll and reconciliation.",
      icon: "finance",
      href: "/services/data-back-office/finance-accounting",
      linkLabel: "Explore finance & accounting",
    },
    {
      title: "Digital Marketing & Lead Generation",
      description: "SEO, campaigns and verified prospect research measured against business results.",
      icon: "marketing",
      href: "/services/digital-marketing",
      linkLabel: "Explore digital marketing",
    },
    {
      title: "Power & Renewable Energy",
      description: "Clean energy and sustainable power solutions for organizations and communities.",
      icon: "energy",
      href: "/sales-enquiry",
      linkLabel: "Discuss your requirements",
    },
  ] satisfies ServiceArea[],
  about: {
    eyebrow: "Why Net Bangla",
    title: "A long-term partner, accountable for results",
    lead: "We combine industry expertise, advanced technologies and a customer-focused approach to help organizations streamline operations, optimize costs and grow sustainably.",
    image: "/home/meeting-main.jpg",
    imageAlt: "A Net Bangla team reviewing a client presentation in a meeting room",
    cta: { label: "About Net Bangla", href: "/about" },
  },
  industriesIntro: {
    eyebrow: "Industries",
    title: "Experience across sectors",
    lead: "We work with government, public and private sector organizations, NGOs, financial institutions and enterprises.",
  },
  testimonialsIntro: {
    eyebrow: "Client perspectives",
    title: "What our clients say",
    cta: { label: "Read success stories", href: "/success-stories" },
  },
  credentialsIntro: {
    eyebrow: "Licences & memberships",
    title: "Registered, licensed and accountable",
  },
  /** Full-colour logos that read on a white background. */
  credentialLogos: {
    btrc: "/brand/btrc-logo.png",
    basis: "/brand/basis-logo.jpg",
    bacco: "/brand/bacco-logo.png",
  } as Record<string, string>,
  band: {
    title: "Let’s discuss what your organization needs",
    text: "Tell us about your goals and our team will recommend the right combination of services.",
    primary: { label: "Request a meeting", href: "#contact" },
    secondary: { label: "Download business profile", href: "/documents/Business-Profile_Net-Bangla-Limited_2025_GENERAL.pdf" },
  },
  contact: {
    eyebrow: "Contact us",
    title: "Start a conversation",
    lead: "Send us your enquiry and the right team will get back to you.",
  },
};
