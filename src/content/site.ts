export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  hasDropdown?: boolean;
}

export interface ClientLogoItem {
  name: string;
  src: string;
  width: number;
  height: number;
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
}

export interface AssuranceItem {
  title: string;
  description: string;
}

export interface IndustryCard {
  title: string;
  tag: string;
  subtitle: string;
  image: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  initials: string;
  avatarGradient?: string;
  verified: boolean;
  rating?: number;
}

export interface AccountabilityItem {
  id: "btrc" | "basis" | "bacco";
  title: string;
  subtitle: string;
  tag: string;
  href: string;
  logo: string;
}

export interface LocationItem {
  name: string;
  address: string;
}

export interface SocialLink {
  platform: "facebook" | "twitter" | "instagram" | "linkedin" | "pinterest" | "behance";
  label: string;
  href: string;
  color: string;
}

export const siteConfig = {
  name: "Net Bangla Ltd",
  domain: "netbanglaltd.com",
  email: "info@netbanglaltd.com",
  phone: "+88 01970 711632",
  tagline: "Empowering Businesses With Technology, Innovation & Infrastructure",
  description:
    "Net Bangla Limited is a diversified technology and infrastructure solutions company delivering innovative services across IT, Telecom, BPO, AI & Automation, Cyber Security, Power and Renewable Energy.",
  header: {
    nav: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Services", href: "/services", hasDropdown: true },
      { label: "AI Automation", href: "/ai-automation", badge: "New" },
      { label: "Success Story", href: "/success-stories" },
      { label: "Sales Enquiry", href: "/sales-enquiry" },
      { label: "Technology Partners", href: "/technology-partners" },
      { label: "Contact", href: "/contact" },
    ] as NavItem[],
    cta: {
      label: "Business Profile",
      href: "/documents/Business-Profile_Net-Bangla-Limited_2025_GENERAL.pdf",
    },
  },
  hero: {
    titlePrefix: "Empowering Businesses With",
    titleEmphasis: "Technology, Innovation & Infrastructure",
    description:
      "Welcome to Net Bangla Limited — a diversified technology and infrastructure solutions company delivering innovative services across IT, Telecom, Business Process Outsourcing (BPO), AI & Automation, Cyber Security, Power and Renewable Energy.\n\nWe combine industry expertise, advanced technologies and a commitment to excellence to help businesses and institutions improve efficiency, accelerate growth and achieve sustainable success. More than a service provider, we are your trusted strategic partner in building a smarter, more connected and sustainable future.",
    primaryCta: {
      label: "Request a meeting ↗",
      href: "#contact",
    },
    secondaryCta: {
      label: "View business profile",
      href: "/company-business-profile",
    },
    chips: [
      "BTRC licensed operator",
      "24/7 redundant operations",
      "Global enterprise delivery",
    ],
    orbitNodes: [
      { label: "Contact Center & CX", x: "2%", y: "18%", color: "#5b7bff", delay: "0s" },
      { label: "Finance & Accounting", x: "58%", y: "6%", color: "#ff6f9f", delay: "-1.5s" },
      { label: "AI & Data Intelligence", x: "60%", y: "80%", color: "#2ee6c5", delay: "-3s" },
      { label: "Software & Cloud", x: "0%", y: "72%", color: "#ffb54d", delay: "-4s" },
    ],
  },
  marqueePartners: [
    "BACCO",
    "infoBip",
    "Serimag",
    "BASIS",
    "BTRC",
    "Asia Telecom",
    "Tabriz Trade Link",
  ],
  clientLogos: [
    { name: "Absolute Reports", src: "/logos/absolute-reports.png", width: 552, height: 187 },
    { name: "Serimag", src: "/logos/serimag.png", width: 561, height: 158 },
    { name: "infoBip", src: "/logos/infobip.png", width: 575, height: 243 },
    { name: "CMC", src: "/logos/cmc.png", width: 291, height: 262 },
    { name: "elitbuzz", src: "/logos/elitbuzz.png", width: 539, height: 204 },
    { name: "AllGoVision", src: "/logos/allgovision.png", width: 236, height: 76 },
    { name: "BASIS", src: "/logos/basis.png", width: 613, height: 210 },
    { name: "Techshino", src: "/logos/techshino.png", width: 262, height: 106 },
    { name: "BACCO", src: "/logos/bacco.png", width: 803, height: 233 },
  ] as ClientLogoItem[],
  stats: [
    { value: 352, label: "Projects completed" },
    { value: 120, suffix: "+", label: "Happy customers" },
    { value: 12, label: "Awards received" },
    { value: 15, label: "Years in service" },
  ] as StatItem[],
  capabilities: {
    title: "Specialist teams.",
    subtitle: "Connected capabilities.",
    cta: {
      label: "Find your solution ↗",
      href: "/services",
    },
  },
  scale: {
    title: "Ready for",
    titleHighlight: "enterprise scale.",
    assurances: [
      {
        title: "Governance & confidentiality",
        description: "NDA-led confidentiality to protect your information.",
      },
      {
        title: "Dedicated supervision",
        description: "Managed delivery teams for consistent, quality operations.",
      },
      {
        title: "Operational continuity",
        description: "Resilient infrastructure and structured service delivery.",
      },
    ] as AssuranceItem[],
    workstations: "400+",
    workstationsCaption: "workstations on a 24/7 enterprise floor in Aftabnagar, Dhaka.",
  },
  industries: {
    title: "Expertise across",
    titleHighlight: "industries.",
    subtitle: "Connected services for complex, evolving organizations.",
    row1: [
      {
        title: "Telecom & Networks",
        tag: "TELECOM",
        subtitle: "24/7 Redundant operations",
        image: "/industries/telecom.webp",
      },
      {
        title: "Banking & FinTech",
        tag: "FINTECH",
        subtitle: "Risk & settlement processing",
        image: "/industries/fintech.webp",
      },
      {
        title: "Healthcare & Pharma",
        tag: "HEALTHCARE",
        subtitle: "Clinical & patient care",
        image: "/industries/healthcare.webp",
      },
      {
        title: "Government & Public",
        tag: "PUBLIC SECTOR",
        subtitle: "Citizen services & data security",
        image: "/industries/government.webp",
      },
      {
        title: "E-commerce & FMCG",
        tag: "RETAIL & FMCG",
        subtitle: "Omnichannel customer care",
        image: "/industries/ecommerce.webp",
      },
      {
        title: "Multinationals & Tech",
        tag: "ENTERPRISE TECH",
        subtitle: "Global cloud & IT support",
        image: "/industries/tech.webp",
      },
      {
        title: "Corporate Compliance",
        tag: "GOVERNANCE",
        subtitle: "Audit & regulatory workflow",
        image: "/industries/compliance.webp",
      },
      {
        title: "Education & NGOs",
        tag: "EDUCATION & NGO",
        subtitle: "Donor outreach & programs",
        image: "/industries/education.webp",
      },
    ] as IndustryCard[],
    row2: [
      {
        title: "Multinationals & Tech",
        tag: "ENTERPRISE TECH",
        subtitle: "Global cloud & IT support",
        image: "/industries/tech.webp",
      },
      {
        title: "E-commerce & FMCG",
        tag: "RETAIL & FMCG",
        subtitle: "Omnichannel customer care",
        image: "/industries/ecommerce.webp",
      },
      {
        title: "Corporate Compliance",
        tag: "GOVERNANCE",
        subtitle: "Audit & regulatory workflow",
        image: "/industries/compliance.webp",
      },
      {
        title: "Education & NGOs",
        tag: "EDUCATION & NGO",
        subtitle: "Donor outreach & programs",
        image: "/industries/education.webp",
      },
      {
        title: "Telecom & Networks",
        tag: "TELECOM",
        subtitle: "24/7 Redundant operations",
        image: "/industries/telecom.webp",
      },
      {
        title: "Banking & FinTech",
        tag: "FINTECH",
        subtitle: "Risk & settlement processing",
        image: "/industries/fintech.webp",
      },
      {
        title: "Healthcare & Pharma",
        tag: "HEALTHCARE",
        subtitle: "Clinical & patient care",
        image: "/industries/healthcare.webp",
      },
      {
        title: "Government & Public",
        tag: "PUBLIC SECTOR",
        subtitle: "Citizen services & data security",
        image: "/industries/government.webp",
      },
    ] as IndustryCard[],
  },
  testimonials: {
    eyebrow: "CLIENT PERSPECTIVES",
    title: "Partnerships,",
    titleHighlight: "in their words.",
    items: [
      {
        quote:
          "The comprehensive support provided by Net Bangla Limited covers our Telecom Surveys, Data Entry, R&D, and VAS Projects.",
        name: "ROBI Axiata Limited",
        role: "Telecom operations & VAS projects",
        initials: "RA",
        avatarGradient: "linear-gradient(135deg,#e11d48,#f97316)",
        verified: true,
        rating: 5,
      },
      {
        quote:
          "We engaged Net Bangla Limited for essential Data Analysis services to optimize our telecom performance here in Hong Kong.",
        name: "Asia Telecom",
        role: "Data analysis & intelligence",
        initials: "AT",
        avatarGradient: "linear-gradient(135deg,#2b4bff,#12d6b8)",
        verified: true,
        rating: 5,
      },
      {
        quote:
          "Net Bangla Limited has been an invaluable technology and digital back-office partner, handling complex high-volume operations with zero operational friction.",
        name: "Tabriz Trade Link",
        role: "Global IT & digital support",
        initials: "TT",
        avatarGradient: "linear-gradient(135deg,#ff8a3d,#ff4d8d)",
        verified: true,
        rating: 5,
      },
    ] as TestimonialItem[],
  },
  accountability: {
    title: "A foundation",
    titleHighlight: "of accountability.",
    cta: {
      label: "Request compliance information ↗",
      href: "#contact",
    },
    items: [
      {
        id: "btrc",
        title: "BTRC",
        subtitle: "Regulatory registration",
        tag: "Regulatory Registration",
        href: "#contact",
        logo: "/credentials/btrc.png",
      },
      {
        id: "basis",
        title: "BASIS",
        subtitle: "Industry membership",
        tag: "Industry Membership",
        href: "#contact",
        logo: "/credentials/basis.png",
      },
      {
        id: "bacco",
        title: "BACCO",
        subtitle: "Industry membership",
        tag: "Industry Membership",
        href: "#contact",
        logo: "/credentials/bacco.png",
      },
    ] as AccountabilityItem[],
  },
  contact: {
    heading: "Your next chapter. Let’s build it.",
    description: "Tell us about your business and what you need.",
    email: "info@netbanglaltd.com",
    serviceOptions: [
      "Contact Center & CX",
      "Finance & Accounting",
      "AI & Data Intelligence",
      "Software & Cloud",
      "Lead Generation",
      "SEO & Digital Marketing",
    ],
    submitButton: "Prepare my enquiry",
    note: "Prepare a draft, then send it from your email app.",
  },
  footer: {
    brandDescription:
      "Your trusted outsourcing partner. BPO, Finance, Contact Center, Digital Marketing, Data Analysis and ITES services, delivered globally.",
    importantLinks: [
      { label: "Contact Center Services", href: "/services/contact-center" },
      { label: "B2B & B2C Lead Generation", href: "/services/lead-generation" },
      { label: "Search Engine Optimization", href: "/services/seo" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "Data Processing & Back Office", href: "/services/data-back-office" },
    ],
    resources: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Contact", href: "/contact" },
      { label: "Company Business Profile", href: "/company-business-profile" },
      { label: "Business profile (PDF)", href: "/documents/Business-Profile_Net-Bangla-Limited_2025_GENERAL.pdf" },
      { label: "Industry memberships", href: "/about#about-memberships" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Data Security", href: "/data-security" },
      { label: "FAQ", href: "/faq" },
    ],
    locations: [
      {
        name: "Bangladesh",
        address:
          "Level # 02&03, House # 07, Road # 11, Block # L, Sector # 03, Aftabnagar, Dhaka-1212",
      },
      {
        name: "Denmark office",
        address: "Thuresensgade 9 A, st th, 5000 Odense C",
      },
      {
        name: "Canada office",
        address: "STYA Consulting Inc, Montreal, QC",
      },
    ] as LocationItem[],
    socials: [
      {
        platform: "facebook",
        label: "Facebook",
        href: "https://facebook.com/netbanglaltd",
        color: "#1877F2",
      },
      {
        platform: "twitter",
        label: "Twitter",
        href: "https://twitter.com/netbanglaltd",
        color: "#1DA1F2",
      },
      {
        platform: "instagram",
        label: "Instagram",
        href: "https://instagram.com/netbanglaltd",
        color: "#E4405F",
      },
      {
        platform: "linkedin",
        label: "LinkedIn",
        href: "https://linkedin.com/company/net-bangla-ltd",
        color: "#0A66C2",
      },
      {
        platform: "pinterest",
        label: "Pinterest",
        href: "https://pinterest.com/netbanglaltd",
        color: "#E60023",
      },
      {
        platform: "behance",
        label: "Behance",
        href: "https://behance.net/netbanglaltd",
        color: "#053EFF",
      },
    ] as SocialLink[],
    bigWordmark: "Net Bangla Ltd",
    copyright: "© 2026 Net Bangla Ltd. All rights reserved.",
  },
};
