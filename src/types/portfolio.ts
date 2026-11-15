export interface NavItem {
  label: string;
  href: string;
}

export interface MetricItem {
  id: string;
  icon: string;
  value: string;
  label: string;
  sublabel?: string;
}

export interface TechSkill {
  name: string;
  category: 'backend' | 'frontend' | 'database' | 'tool';
  iconKey: string;
}

export interface CaseStudyStep {
  label: string;
  detail: string;
}

export interface CaseStudyScreenshot {
  src: string;
  caption: string;
}

export interface CaseStudy {
  overview: string;
  problem: string;
  solution: string;
  role: string;
  features: string[];
  flow?: CaseStudyStep[];
  results: string[];
  screenshots?: CaseStudyScreenshot[];
}

export interface ProjectItem {
  id: string;
  title: string;
  name: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  image?: string;
  /** Shown on the card when the image is a designed mockup, not a real screenshot */
  imageNote?: string;
  tags: string[];
  repos?: { label: string; url: string }[];
  isPrivate?: boolean;
  featured?: boolean;
  caseStudy?: CaseStudy;
}

export interface TimelineMilestone {
  period: string;
  title: string;
  company: string;
  location?: string;
  bullets: string[];
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  location: string;
}

export interface ContactInfo {
  type: 'email' | 'phone' | 'whatsapp' | 'github' | 'linkedin' | 'location';
  label: string;
  value: string;
  href?: string;
}
