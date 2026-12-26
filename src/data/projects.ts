export type ProjectCategory =
  | "Real Estate"
  | "E-commerce"
  | "Agency & Corporate"
  | "Healthcare";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProofAudit {
  id: "mobile" | "desktop";
  label: string;
  score: string;
  src: string;
  alt: string;
  readout: ProjectMetric[];
}

export interface CaseStudy {
  outcomeType: "verified" | "shipped";
  /** Source and date of the measurement. Set only when outcomeType is "verified". */
  verification?: string;
  problem: string;
  architecture: string[];
  outcomes: string[];
  audits?: ProofAudit[];
  auditSummary?: AuditSummary[];
}

export interface AuditSummary {
  id: "mobile" | "desktop";
  label: string;
  performance: string;
  accessibility: string;
  bestPractices: string;
  seo: string;
  agenticBrowsing: string;
  readout: ProjectMetric[];
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  role: string;
  summary: string;
  stack: string[];
  url: string;
  img: string;
  featured: boolean;
  metrics?: ProjectMetric[];
  caseStudy?: CaseStudy;
}

export const PROJECTS: Project[] = [
  {
    slug: "aashray-homes",
    name: "Aashray Homes",
    category: "Real Estate",
    role: "WordPress Engineer",
    summary:
      "Custom modular WordPress architecture for a Kolkata real estate developer — engineered without heavy page builders to hit 99/100 Mobile and 100/100 Desktop PageSpeed.",
    stack: ["WordPress", "Custom PHP", "Modular Templates", "Core Web Vitals"],
    url: "https://aashrayhomes.net/",
    img: "/images/project-aashrayhomes.png",
    featured: true,
    metrics: [
      { label: "Mobile Performance", value: "99 / 100" },
      { label: "Desktop Performance", value: "100 / 100" },
      { label: "Total Blocking Time", value: "0 ms" },
      { label: "Mobile LCP", value: "1.6 s" },
    ],
    caseStudy: {
      outcomeType: "verified",
      verification: "Lighthouse lab data via PageSpeed Insights, 18 Dec 2026",
      problem:
        "Real estate showcases typically suffer from heavy page-builder bloat, slow mobile hero paints, and layout shifts across multi-project galleries.",
      architecture: [
        "Architected a custom modular WordPress theme using clean PHP template parts (front-page, upcoming, completed projects, and lightbox modules) instead of Elementor/Divi.",
        "Implemented conditional script and stylesheet loading via custom enqueue rules to achieve 0ms Total Blocking Time.",
        "Built an interactive project lightbox wired directly to enquiry form pre-selection so prospective buyers select a specific property in one click.",
        "Delivered art-directed responsive retina assets with explicit dimensions to lock Cumulative Layout Shift (CLS) at 0 on mobile.",
      ],
      outcomes: [
        "99/100 Mobile Performance and 100/100 Desktop Performance.",
        "100/100 SEO and 100/100 Best Practices, with 97/100 Accessibility.",
        "LCP of 1.6s on mobile and 0.5s on desktop, with 0ms Total Blocking Time.",
      ],
      audits: [
        {
          id: "mobile",
          label: "Mobile",
          score: "99",
          src: "/images/proof-aashray-mobile.png",
          alt: "PageSpeed Insights mobile report for Aashray Homes, 99 Performance",
          readout: [
            { label: "Perf", value: "99" },
            { label: "FCP", value: "1.2s" },
            { label: "LCP", value: "1.6s" },
            { label: "TBT", value: "0ms" },
            { label: "CLS", value: "0" },
          ],
        },
        {
          id: "desktop",
          label: "Desktop",
          score: "100",
          src: "/images/proof-aashray-desktop.png",
          alt: "PageSpeed Insights desktop report for Aashray Homes, 100 Performance",
          readout: [
            { label: "Perf", value: "100" },
            { label: "FCP", value: "0.3s" },
            { label: "LCP", value: "0.5s" },
            { label: "TBT", value: "0ms" },
            { label: "CLS", value: "0.002" },
          ],
        },
      ],
    },
  },
  {
    slug: "cane-creme",
    name: "Cane Creme",
    category: "E-commerce",
    role: "Shopify & Conversion Engineer",
    summary:
      "Native Shopify Liquid and JavaScript features for a D2C snacks and gifting brand: predictive search, cart drawer incentives, image sliders and mobile UX work.",
    stack: ["Shopify", "Liquid", "JavaScript", "Conversion UX"],
    url: "https://www.canecreme.co/",
    img: "/images/project-canecreme.png",
    featured: true,
    metrics: [
      { label: "Paid Cart Apps", value: "0 Added" },
      { label: "Platform", value: "Shopify" },
      { label: "Focus", value: "Cart & Mobile UX" },
    ],
    caseStudy: {
      outcomeType: "shipped",
      problem:
        "The storefront needed product search, a cart promo and a free-shipping prompt without adding paid cart apps and their scripts.",
      architecture: [
        "Predictive search dropdown built in theme JavaScript on Shopify's /search/suggest.json endpoint.",
        "Cart drawer extended natively in Liquid and JavaScript with a CREME30 promo banner and a free-shipping threshold bar.",
        "Product cards, spacing and tap targets reworked for small viewports.",
      ],
      outcomes: [
        "Predictive product search.",
        "Cart drawer with CREME30 promo banner and free-shipping threshold bar.",
        "Product image sliders.",
        "Mobile UX refinements, with zero paid third-party cart apps.",
      ],
    },
  },
  {
    slug: "litadzmedia",
    name: "Litadzmedia",
    category: "Agency & Corporate",
    role: "WordPress Developer",
    summary:
      "Responsive WordPress website for a digital marketing agency, engineered for clean service hierarchy, tracking placement, technical SEO, and verified 91 Mobile / 94 Desktop PageSpeed.",
    stack: ["WordPress", "PHP", "Technical SEO", "Analytics"],
    url: "https://litadzmedia.in/",
    img: "/images/project-litadzmedia.png",
    featured: true,
    metrics: [
      { label: "Mobile Performance", value: "91 / 100" },
      { label: "Desktop Performance", value: "94 / 100" },
      { label: "SEO & Best Practices", value: "100 / 100" },
      { label: "Agentic Browsing", value: "3 / 3" },
    ],
    caseStudy: {
      outcomeType: "verified",
      verification: "Lighthouse lab data via PageSpeed Insights, 26 Dec 2026",
      problem:
        "A performance marketing agency needs a web presence where forms, campaign tracking and SEO metadata work without plugin conflicts or sluggish mobile performance.",
      architecture: [
        "Responsive WordPress templates structured around a clear service hierarchy and lead capture.",
        "Plugin compatibility issues resolved and analytics/tracking script placement standardized.",
        "Semantic heading structure and technical SEO foundations built into the templates.",
      ],
      outcomes: [
        "91/100 Mobile Performance (FCP 2.6s, LCP 2.6s, TBT 0ms, CLS 0, SI 4.1s).",
        "94/100 Desktop Performance (FCP 0.7s, LCP 0.7s, TBT 130ms, CLS 0, SI 1.9s).",
        "100/100 SEO, 100/100 Best Practices, 96/100 Accessibility, and 3/3 Agentic Browsing on both mobile and desktop.",
      ],
      auditSummary: [
        {
          id: "mobile",
          label: "Mobile",
          performance: "91",
          accessibility: "96",
          bestPractices: "100",
          seo: "100",
          agenticBrowsing: "3/3",
          readout: [
            { label: "Perf", value: "91" },
            { label: "FCP", value: "2.6s" },
            { label: "LCP", value: "2.6s" },
            { label: "TBT", value: "0ms" },
            { label: "CLS", value: "0" },
            { label: "SI", value: "4.1s" },
          ],
        },
        {
          id: "desktop",
          label: "Desktop",
          performance: "94",
          accessibility: "96",
          bestPractices: "100",
          seo: "100",
          agenticBrowsing: "3/3",
          readout: [
            { label: "Perf", value: "94" },
            { label: "FCP", value: "0.7s" },
            { label: "LCP", value: "0.7s" },
            { label: "TBT", value: "130ms" },
            { label: "CLS", value: "0" },
            { label: "SI", value: "1.9s" },
          ],
        },
      ],
    },
  },
  {
    slug: "baby-aroosa",
    name: "Baby Aroosa",
    category: "E-commerce",
    role: "Web & E-commerce Developer",
    summary:
      "E-commerce storefront for a luxury baby clothing and accessories brand shipping internationally.",
    stack: ["E-commerce", "Responsive UX", "Performance"],
    url: "https://babyaroosa.com/",
    img: "/images/project-babyaroosa.png",
    featured: false,
  },
  {
    slug: "karmanya-ayurveda",
    name: "Karmanya Ayurveda",
    category: "Healthcare",
    role: "WordPress Developer",
    summary:
      "Treatment-focused healthcare website for a Kerala Ayurvedic clinical centre in Pune, structured around patient trust and appointment enquiries.",
    stack: ["WordPress", "Technical SEO", "Lead Capture"],
    url: "https://karmanyaayurveda.com/",
    img: "/images/project-karmanya.png",
    featured: false,
  },
  {
    slug: "noorvyaa",
    name: "Noorvyaa",
    category: "E-commerce",
    role: "Shopify Developer",
    summary:
      "Shopify storefront for a lab-grown moissanite jewellery brand, from product catalog structure to mobile checkout.",
    stack: ["Shopify", "Liquid", "E-commerce"],
    url: "https://noorvyaa.com/",
    img: "/images/project-noorvyaa.png",
    featured: false,
  },
  {
    slug: "chahana-jewel-co",
    name: "Chahana Jewel Co.",
    category: "E-commerce",
    role: "Shopify Developer",
    summary:
      "Shopify e-commerce build for an anti-tarnish fashion jewellery brand with collection merchandising.",
    stack: ["Shopify", "E-commerce", "UI/UX"],
    url: "https://chahanajewelco.com/",
    img: "/images/project-chahana.png",
    featured: false,
  },
  {
    slug: "edot-solutions",
    name: "Edot Solutions",
    category: "Agency & Corporate",
    role: "WordPress Developer",
    summary:
      "Corporate website for a real estate digital marketing agency, including interactive brochure galleries and CRM integrations.",
    stack: ["WordPress", "PHP", "CRM Integration"],
    url: "https://edotsolutions.in/home/",
    img: "/images/project-edot.png",
    featured: false,
  },
  {
    slug: "ajtb-bengal",
    name: "AJTB Bengal",
    category: "Real Estate",
    role: "WordPress Developer",
    summary:
      "Real estate project website built on WordPress with mobile-first inquiry flows.",
    stack: ["WordPress", "Real Estate", "Responsive"],
    url: "https://ajtbengal.com/",
    img: "/images/project-ajtbengal.png",
    featured: false,
  },
  {
    slug: "true-marketing-talk",
    name: "True Marketing Talk",
    category: "Agency & Corporate",
    role: "WordPress Developer",
    summary:
      "Digital marketing agency website built and performance-tuned on WordPress.",
    stack: ["WordPress", "Performance", "SEO"],
    url: "https://truemarketingtalk.com/",
    img: "/images/project-truemarketing.png",
    featured: false,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);