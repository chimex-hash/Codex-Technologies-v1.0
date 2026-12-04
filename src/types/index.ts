export interface Project {
  id: string;
  title: string;
  client: string;
  category: 'web-app' | 'ecommerce' | 'saas' | 'design-system';
  categoryLabel: string;
  year: string;
  summary: string;
  deliverables: string[];
  techStack: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  image: string;
  featured: boolean;
  liveUrl?: string;
  challenge: string;
  solution: string;
  outcome: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  tech: string[];
  idealFor: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  location: string;
  quote: string;
  verified: boolean;
  metric: string;
  avatarInitials: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
}

export interface SearchResultItem {
  id: string;
  title: string;
  category: 'Services' | 'Portfolio' | 'Testimonials' | 'Process' | 'Tech Stack';
  description: string;
  actionType: 'navigate' | 'open_project';
  targetId: string;
}

export type InquiryStatus = 'new' | 'in_review' | 'responded' | 'archived';

export interface ClientInquiry {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  company?: string;
  serviceType: string;
  budget: string;
  timeline: string;
  message: string;
  status: InquiryStatus;
  internalNotes?: string;
}
