export interface PartnerItem {
  name: string;
  category: "Regulatory Registration" | "Industry Membership" | "Technology Partner";
  description: string;
  verificationBadge: string;
  website?: string;
}

export const partnersContent: PartnerItem[] = [
  {
    name: "BTRC",
    category: "Regulatory Registration",
    description:
      "Bangladesh Telecommunication Regulatory Commission (BTRC). Net Bangla Ltd is a licensed Call Center & BPO Operator in full compliance with national telecommunication directives and international routing standards.",
    verificationBadge: "Licensed Operator",
  },
  {
    name: "BASIS",
    category: "Industry Membership",
    description:
      "Bangladesh Association of Software and Information Services (BASIS). Official member driving technology exports, ethical engineering standards, and international IT partnership frameworks.",
    verificationBadge: "Registered Member",
  },
  {
    name: "BACCO",
    category: "Industry Membership",
    description:
      "Bangladesh Association of Contact Center & Outsourcing (BACCO). Net Bangla is an accredited member actively upholding contact center labor standards, 24/7 operating protocols, and workforce development.",
    verificationBadge: "Accredited Member",
  },
  {
    name: "infoBip",
    category: "Technology Partner",
    description:
      "Global cloud communications platform partner providing enterprise SMS gateways, omnichannel messaging APIs, and reliable telecom routing for Net Bangla's international contact center accounts.",
    verificationBadge: "Communications Partner",
  },
  {
    name: "Serimag",
    category: "Technology Partner",
    description:
      "Specialized AI and automated document processing technology collaboration, enabling high-volume semantic extraction and automated OCR processing for back-office pipelines.",
    verificationBadge: "AI & OCR Partner",
  },
  {
    name: "Asia Telecom",
    category: "Technology Partner",
    description:
      "Hong Kong-based telecommunications enterprise collaborating with Net Bangla for high-volume network telemetry, survey processing, and regional data intelligence services.",
    verificationBadge: "Enterprise Client & Partner",
  },
  {
    name: "Tabriz Trade Link",
    category: "Technology Partner",
    description:
      "International trade and digital solutions company partnering with Net Bangla Ltd for high-volume operational back-office processing and continuous IT support.",
    verificationBadge: "Global Operations Partner",
  },
];
