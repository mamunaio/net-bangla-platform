/**
 * Net Bangla Platform - Shared TypeScript Definitions
 */

export interface NavItem {
  label: string;
  href: string;
  isOptionalOnTablet?: boolean;
}

export interface MegaMenuSubLink {
  title: string;
  href: string;
}

export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  description: string;
  services: string[];
}

export interface SectorItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
}

export interface LeadershipMember {
  initials: string;
  name: string;
  title: string;
  bio: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  isPrimary?: boolean;
}

export interface PartnerCredential {
  name: string;
  category: string;
}

