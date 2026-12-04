export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureHighlight {
  id: string;
  title: string;
  description: string;
}

export interface TrustMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
}

export interface HealthcareService {
  id: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  accent: "green" | "sky";
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  accent: "green" | "sky";
}

export interface CareRoleProfile {
  id: string;
  roleTitle: string;
  department: string;
  summary: string;
  focusAreas: string[];
  accent: "green" | "sky";
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  careType: string;
  isDemo: true;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
