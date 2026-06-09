export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
  source?: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  data?: ContactFormData & {
    id: string;
    submittedAt: string;
  };
}

export interface DemoRequest {
  name: string;
  email: string;
  company?: string;
  companyName?: string;
  role?: string;
  eventVolume?: string;
}

export interface DemoRequestResponse {
  success: boolean;
  message?: string;
  error?: string;
  bookingLink?: string;
}

export interface NewsletterSubscriber {
  email: string;
}

export interface NewsletterSubscription {
  email: string;
}

export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface HowItWorksStep {
  title: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  price: number | null;
  currency?: string;
  billingPeriod?: string;
  highlighted?: boolean;
  popular?: boolean;
  features: string[];
  cta?: {
    label: string;
    href: string;
  };
  ctaText?: string;
  ctaHref?: string;
}
