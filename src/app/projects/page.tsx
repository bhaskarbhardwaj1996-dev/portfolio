import type { Metadata } from "next";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { FEATURED_PROJECTS, PROJECTS } from "@/data/projects";
import ProjectsArchive from "@/components/ProjectsArchive";
import SpotlightCard from "@/components/motion/SpotlightCard";
import WaveButton from "@/components/ui/WaveButton";
import CopyEmailButton from "@/components/ui/CopyEmailButton";

const SITE_URL = "https://www.bhaskardev.com";
const TITLE = "Projects | Bhaskar Bhardwaj, WordPress & Web Platform Engineer";
const DESCRIPTION = `${PROJECTS.length} production websites across WordPress, Shopify and e-commerce, including ${FEATURED_PROJECTS.length} detailed engineering case studies.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    siteName: "Bhaskar Bhardwaj",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    url: "/projects",
    images: [{ url: FEATURED_PROJECTS[0].img, alt: FEATURED_PROJECTS[0].name }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [FEATURED_PROJECTS[0].img],
  },
};

const STATS = [
  { value: PROJECTS.length, label: "Production builds" },
  { value: FEATURED_PROJECTS.length, label: "Case studies" },
  {
    value: PROJECTS.filter((p) => p.stack.includes("WordPress")).length,
    label: "WordPress builds",
  },
  {
    value: PROJECTS.filter((p) => p.stack.includes("Shopify")).length,
    label: "Shopify builds",
  },
];

const PROJECTS_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/projects#webpage`,
      url: `${SITE_URL}/projects`,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${SITE_URL}/projects`,
        },
      ],
    },
  ],
};

export default function ProjectsPage() {
  return (
    <main className="pt-[72px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PROJECTS_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      {/* ============ HERO ============ */}
      <header className="relative border-b border-primary/10 bg-bg bg-swiss-grid overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_90%_0%,rgba(235,58,20,0.12),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6 py-12 md:py-20">
          <p className="animate-hero-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">
            // Project Archive
          </p>
          <h1 className="animate-hero-slide mt-4 max-w-3xl text-[clamp(2.35rem,7.5vw,4.35rem)] font-black leading-[1.03] tracking-[-0.04em] text-primary">
            Shipped to production<span className="text-accent">.</span>
          </h1>
          <p className="animate-hero-slide mt-5 max-w-xl text-[15px] sm:text-lg leading-relaxed text-muted">
            Every project here links to a live production site. Three include a
            full engineering case study covering architecture and outcomes.
          </p>
          <dl className="animate-hero-4 mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-primary/12 bg-primary/10 lg:grid-cols-4 shadow-[0_14px_34px_-24px_rgba(12,12,14,0.2)]">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse bg-surface p-5">
                <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  {stat.label}
                </dt>
                <dd className="text-3xl font-black tracking-tight text-primary">
                  {String(stat.value).padStart(2, "0")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <ProjectsArchive projects={PROJECTS} />

      {/* ============ CTA BAND ============ */}
      <section
        aria-labelledby="archive-cta"
        className="bg-bg py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <SpotlightCard className="relative rounded-3xl border border-white/12 bg-dark bg-dark-grid text-white p-6 sm:p-12 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_95%_0%,rgba(235,58,20,0.22),transparent_70%)]"
            />
            <div className="relative">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7A5C]">
                // Hiring or need a partner?
              </p>
              <h2
                id="archive-cta"
                className="mt-4 max-w-2xl text-[clamp(1.75rem,5.5vw,2.75rem)] font-black leading-tight tracking-[-0.03em]"
              >
                Remote engineering roles and white-label agency builds.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] sm:text-base leading-relaxed text-white/75">
                For US and EU hiring managers and agency founders. Based in India
                (IST), with 4+ hours of daily overlap.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <CopyEmailButton variant="light" className="w-full sm:w-auto" />
                <WaveButton
                  href="mailto:bhaskarbhardwaj1996@gmail.com"
                  variant="dark-outline"
                  className="w-full sm:w-auto"
                >
                  <Mail className="h-4 w-4" />
                  Open Mail App
                </WaveButton>
                <WaveButton
                  href="https://www.linkedin.com/in/bhaskar-bhardwaj-/"
                  external
                  variant="dark-outline"
                  className="w-full sm:w-auto"
                >
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                </WaveButton>
                <WaveButton
                  href="/resume/Bhaskar-Bhardwaj-Resume.pdf"
                  download="Bhaskar-Bhardwaj-Resume.pdf"
                  variant="dark-outline"
                  className="w-full sm:w-auto"
                >
                  Resume PDF
                  <Download className="h-4 w-4" />
                </WaveButton>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </main>
  );
}