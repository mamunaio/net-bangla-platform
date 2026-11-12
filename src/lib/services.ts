export interface ServiceItem {
  title: string;
  href: string;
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
      },
      {
        title: "Finance & Accounting (F&A) BPO",
        href: "/#capability-operations",
      },
      {
        title: "IT BPO",
        href: "/#capability-operations",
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
      },
      {
        title: "E-commerce Solutions",
        href: "/#capability-engineering",
      },
      {
        title: "Backend Development & Cloud Deployment (AWS / Azure)",
        href: "/#capability-engineering",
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
      },
      {
        title: "Data Analytics and Visualization",
        href: "/#capability-ai",
      },
      {
        title: "Analytics Services & Business Intelligence (BI)",
        href: "/#capability-ai",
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
      },
      {
        title: "Digital Marketing, Graphic & Branding",
        href: "/#capability-growth",
      },
      {
        title: "IT & Security Services",
        href: "/#capability-growth",
      },
    ],
  },
];

