export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "01",
    role: "Web Developer",
    company: "Edot Solutions Private Limited",
    period: "Sep 2025 – Present",
    location: "India · Remote / Hybrid",
    highlights: [
      "Architect custom WordPress themes, modular template parts, and WooCommerce builds without bloated page builders.",
      "Engineer CRM, payment gateway, and third-party REST API integrations for lead-generation and commercial platforms.",
      "Drive Core Web Vitals optimization (achieving 99–100 Lighthouse performance), technical SEO, and production security.",
    ],
  },
  {
    id: "02",
    role: "WordPress Developer",
    company: "Litadzmedia Private Limited",
    period: "Aug 2024 – Jul 2025",
    location: "India",
    highlights: [
      "Built conversion-focused WordPress websites and campaign landing pages with clean responsive implementation.",
      "Resolved WooCommerce and plugin compatibility bottlenecks, improving page speed and analytics tracking reliability.",
      "Implemented technical SEO foundations and UI/UX refinements across client properties.",
    ],
  },
  {
    id: "03",
    role: "Web Developer",
    company: "Dazzler Software Private Limited",
    period: "Jan 2022 – Jul 2024",
    location: "India",
    highlights: [
      "Developed custom WordPress themes, plugins, and WooCommerce checkout/payment customizations.",
      "Managed database operations, zero-downtime website migrations, security hardening, and ongoing production debugging.",
    ],
  },
];