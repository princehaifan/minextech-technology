import { LucideIcon } from 'lucide-react';

export interface Testimonial {
  id: number;
  content: string;
  author: string;
  role: string;
  company: string;
  initials: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  icon: LucideIcon;
}

export interface Stat {
  id: number;
  value: string;
  label: string;
}

export interface NavItem {
  label: string;
  href: string;
}