import { Code2, Cloud, Fingerprint, Cpu, ShieldCheck, BarChart3, Database, Globe, Smartphone, Lock } from 'lucide-react';
import { Testimonial, Service, Stat, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Proof', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    content: "Minex rebuilt our payment pipeline and we processed 3x more transactions during peak without downtime.",
    author: "Aisha Bello",
    role: "CTO",
    company: "LagosPay",
    initials: "AB"
  },
  {
    id: 2,
    content: "Their biometric ID system reduced fraud rates by 86% in our pilot. Secure, fast, and compliant.",
    author: "Kelechi M",
    role: "Head of Ops",
    company: "SecureID",
    initials: "KM"
  },
  {
    id: 3,
    content: "Fast, communicative, and delivery-focused. The team exceeded our SLA targets consistently.",
    author: "Tunde O.",
    role: "CTO",
    company: "EduExams",
    initials: "TO"
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Software & App Development",
    description: "Enterprise-grade web and mobile systems — API-first, secure, and scalable.",
    longDescription: "We build high-performance native and cross-platform applications tailored to your business needs. From initial concept to deployment, our team ensures robust architecture, modern UI/UX, and seamless integration with existing systems.",
    icon: Code2,
    features: [
      "Custom Software Development",
      "Web Development (React, Next.js, Node)",
      "Mobile App Development (iOS, Android, Flutter)",
      "Product Strategy & Architecture",
      "Digital Product Development"
    ]
  },
  {
    id: 2,
    title: "Cloud & Infrastructure",
    description: "Migrations, infra automation, CI/CD and cost-optimized cloud stacks.",
    longDescription: "Accelerate your digital transformation with our comprehensive cloud services. We handle migration, infrastructure as code, and ongoing management to ensure high availability and security.",
    icon: Cloud,
    features: [
      "Cloud Services (AWS, Azure, GCP)",
      "DevOps & CI/CD Pipelines",
      "Cloud Infrastructure Engineering",
      "Migration & Re-engineering",
      "Platform Engineering"
    ]
  },
  {
    id: 3,
    title: "Identity & Biometrics",
    description: "Multi-modal biometric solutions for secure verification at scale.",
    longDescription: "Implement state-of-the-art identity management systems. Our biometric solutions cover facial recognition, fingerprint matching, and secure digital identity verification for government and fintech sectors.",
    icon: Fingerprint,
    features: [
      "Identity Management Systems",
      "Biometric Authentication",
      "Facial & Fingerprint Matching",
      "Security Solutions",
      "Offline-capable Verification"
    ]
  },
  {
    id: 4,
    title: "AI & Emerging Tech",
    description: "Harnessing Artificial Intelligence, Machine Learning, and Blockchain.",
    longDescription: "Stay ahead of the curve with our deep tech solutions. We integrate AI for predictive analytics, machine learning for automation, and blockchain for decentralized security.",
    icon: Cpu,
    features: [
      "Artificial Intelligence & ML",
      "Blockchain Solutions",
      "IoT Solutions",
      "Software Engineering & DeepTech",
      "Embedded Systems"
    ]
  },
  {
    id: 5,
    title: "Data & Security",
    description: "Comprehensive data protection, recovery, and compliance auditing.",
    longDescription: "Protect your most valuable asset: data. We offer end-to-end security audits, data recovery plans, and compliance consulting to ensure you meet regulatory standards.",
    icon: ShieldCheck,
    features: [
      "IT Compliance & Auditing",
      "Data Recovery & Backup Solutions",
      "Cybersecurity Assessments",
      "QA & Software Testing",
      "Data & Analytics"
    ]
  },
  {
    id: 6,
    title: "Consulting & Support",
    description: "End-to-end project management, analysis, and operational support.",
    longDescription: "Our partnership doesn't end at deployment. We provide ongoing support, project management, and business analysis to ensure your technology drives business growth.",
    icon: BarChart3,
    features: [
      "Project Management",
      "Business Analysis & PMO",
      "Customer Support Services",
      "Technology & ICT Solutions",
      "FinTech Solutions Consultancy"
    ]
  }
];

export const STATS: Stat[] = [
  { id: 1, value: "99.99%", label: "Uptime across systems" },
  { id: 2, value: "70k+", label: "Transactions/sec" },
  { id: 3, value: "+42%", label: "Performance uplift" },
  { id: 4, value: "30 days", label: "Typical MVP delivery" },
];