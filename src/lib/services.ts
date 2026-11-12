export interface ServiceItem {
  title: string;
  href: string;
  description?: string;
}

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  description: string;
  anchor: string;
  iconName: "Headphones" | "Code2" | "Sparkles" | "ShieldCheck";
  accentColor: string;
  services: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "bpo-operations",
    number: "01",
    title: "BPO & Operations",
    description: "Enterprise business process outsourcing, CRM and back-office management.",
    anchor: "/#capability-operations",
    iconName: "Headphones",
    accentColor: "from-[#105680]/15 to-[#2c8eb1]/15 text-[#105680]",
    services: [
      {
        title: "BPO & Contact Center with CRM/CX",
        href: "/#capability-operations",
        description: "Inbound and outbound multichannel customer care, CX management, and technical helpdesk workflows.",
      },
      {
        title: "Finance & Accounting (F&A) BPO",
        href: "/#capability-operations",
        description: "Accounts payable/receivable, reconciliations, invoice auditing, and financial record management.",
      },
      {
        title: "IT BPO",
        href: "/#capability-operations",
        description: "Back-office IT support, ticket administration, system monitoring, and infrastructure management.",
      },
    ],
  },
  {
    id: "digital-engineering",
    number: "02",
    title: "Software & Web Development",
    description: "End-to-end full stack architecture, digital commerce and cloud platforms.",
    anchor: "/#capability-engineering",
    iconName: "Code2",
    accentColor: "from-[#176fa3]/15 to-[#38bdf8]/15 text-[#14628e]",
    services: [
      {
        title: "Full Stack Website Development and UI/UX Design",
        href: "/#capability-engineering",
        description: "Modern enterprise web platforms, accessible interfaces, design systems, and responsive architectures.",
      },
      {
        title: "E-commerce Solutions",
        href: "/#capability-engineering",
        description: "Secure transactional portals, payment gateway integrations, catalog management, and checkout flows.",
      },
      {
        title: "Backend Development & Cloud Deployment (AWS / Azure)",
        href: "/#capability-engineering",
        description: "Scalable REST/GraphQL APIs, microservices, containerization, and enterprise cloud hosting infrastructure.",
      },
    ],
  },
  {
    id: "ai-data-analytics",
    number: "03",
    title: "AI & Analytics",
    description: "Applied artificial intelligence, business intelligence and data visualization.",
    anchor: "/#capability-ai",
    iconName: "Sparkles",
    accentColor: "from-[#7c3aed]/15 to-[#38bdf8]/15 text-[#6366f1]",
    services: [
      {
        title: "AI-Powered Services",
        href: "/#capability-ai",
        description: "Intelligent document processing, automated categorization, and conversational AI integrations.",
      },
      {
        title: "Data Analytics and Visualization",
        href: "/#capability-ai",
        description: "Interactive executive dashboards, KPI tracking, reporting pipelines, and operational intelligence.",
      },
      {
        title: "Analytics Services & Business Intelligence (BI)",
        href: "/#capability-ai",
        description: "Data warehousing, cross-departmental reporting, predictive trend analysis, and business metrics.",
      },
    ],
  },
  {
    id: "growth-marketing-security",
    number: "04",
    title: "Growth, Marketing & Security",
    description: "AI-driven lead generation, brand marketing and IT security services.",
    anchor: "/#capability-growth",
    iconName: "ShieldCheck",
    accentColor: "from-[#0d9488]/15 to-[#14628e]/15 text-[#0f766e]",
    services: [
      {
        title: "B2B & B2C Lead Generation (AI based)",
        href: "/#capability-growth",
        description: "Targeted outbound prospecting, prospect qualification, pipeline enrichment, and CRM integration.",
      },
      {
        title: "Digital Marketing, Graphic & Branding",
        href: "/#capability-growth",
        description: "Corporate visual identity, marketing collaterals, digital campaign execution, and content delivery.",
      },
      {
        title: "IT & Security Services",
        href: "/#capability-growth",
        description: "Network protection, access governance, endpoint management, and security compliance assessments.",
      },
    ],
  },
];
