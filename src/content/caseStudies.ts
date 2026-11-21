export interface CaseStudy {
  slug: string;
  client: string;
  sector: string;
  location: string;
  challenge: string;
  approach: string;
  result: string;
  quote?: string;
  quoteAuthor?: string;
  quoteRole?: string;
  isDraft?: boolean;
}

export const caseStudiesContent: CaseStudy[] = [
  {
    slug: "asia-telecom",
    client: "Asia Telecom",
    sector: "Telecom & Networks",
    location: "Hong Kong",
    challenge:
      "Managing massive telecom survey datasets and cross-border billing verification across APAC networks without ballooning in-house analytical headcount.",
    approach:
      "Net Bangla deployed a dedicated 24/7 data intelligence team in Dhaka to structure telecom survey pipelines, conduct daily anomaly detection, and deliver standardized reporting.",
    result:
      "Optimized telecom performance across regional operations in Hong Kong, achieving 99.98% SLA compliance and eliminating operational backlogs.",
    quote:
      "“We engaged Net Bangla Limited for essential Data Analysis services to optimize our telecom performance here in Hong Kong. Their reporting clarity is world-class.”",
    quoteAuthor: "Operations Leadership",
    quoteRole: "Asia Telecom",
  },
  {
    slug: "tabriz-trade-link",
    client: "Tabriz Trade Link",
    sector: "Global IT & Digital Support",
    location: "International",
    challenge:
      "Scaling high-volume international digital back-office workflows across multiple time zones while preserving strict data accuracy and confidentiality.",
    approach:
      "Architected an embedded multi-shift back-office operations pod with dual-pass verification and direct integration into the client’s enterprise systems.",
    result:
      "Zero operational friction across high-volume daily transactional workflows, maintaining a sustained 99.85%+ accuracy rate.",
    quote:
      "“Net Bangla Limited has been an invaluable technology and digital back-office partner, handling complex high-volume operations with zero operational friction.”",
    quoteAuthor: "Managing Director",
    quoteRole: "Tabriz Trade Link",
  },
  {
    slug: "global-logistics-data-pipeline",
    client: "Global Logistics Network (DRAFT)",
    sector: "E-commerce & FMCG",
    location: "North America",
    challenge:
      "Processing thousands of multi-format customs declarations and delivery manifests with tight carrier cut-off windows.",
    approach:
      "Automated OCR extraction paired with a dedicated Net Bangla manual verification pod working overnight in North American time zones.",
    result:
      "Average processing turnaround reduced from 14 hours to 45 minutes, with zero carrier demurrage penalties.",
    isDraft: true,
  },
  {
    slug: "fintech-customer-care-pod",
    client: "European Remittance Provider (DRAFT)",
    sector: "Banking & FinTech",
    location: "Europe",
    challenge:
      "Surging tier-1 verification and onboarding inquiries during rapid multi-country expansion across the European Union.",
    approach:
      "Deployed a dedicated bilingual compliance and customer verification pod adhering strictly to European GDPR and AML standards.",
    result:
      "First contact resolution improved from 62% to 91%, maintaining 24/7 response times under 90 seconds.",
    isDraft: true,
  },
];
