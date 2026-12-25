import type { Metadata } from "next";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { FEATURED_PROJECTS, PROJECTS } from "@/data/projects";
import ProjectsArchive from "@/components/ProjectsArchive";
import SpotlightCard from "@/components/motion/SpotlightCard";

const TITLE = "Projects | Bhaskar Bhardwaj, WordPress & Web Platform Engineer";
const DESCRIPTION = `${PROJECTS.length} production websites across WordPress, Shopify and e-commerce, including ${FEATURED_PROJECTS.length} detailed case studies.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    siteName: "Bhaskar Bhardwaj",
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

const CTA_LINK =
  "group inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-full px-6 font-mono text-xs uppercase tracking-[0.12em] transition-colors";

export default function ProjectsPage() {
  return (
    <main className="pt-20">
      {/* ============ HERO ============ */}
      <header className="relative border-b border-primary/10 bg-swiss-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_90%_0%,rgba(235,58,20,0.12),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-6xl px-6 py-12 md:py-20">
          <p className="animate-hero-1 font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
            // Project Archive
          </p>
          <h1 className="animate-hero-slide mt-4 max-w-3xl text-[clamp(2.5rem,7vw,4.25rem)] font-black leading-[1.02] tracking-[-0.04em]">
            Shipped to production<span className="text-accent-ink">.</span>
          </h1>
          <p className="animate-hero-slide mt-5 max-w-xl text-base leading-relaxed text-primary/70 sm:text-lg">
            Every project here links to a live site. Three have a written case
            study covering how they were built.
          </p>
          <dl className="animate-hero-4 mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-primary/10 bg-primary/10 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse bg-surface p-5">
                <dt className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-primary/65">
                  {stat.label}
                </dt>
                <dd className="text-3xl font-black tracking-tight">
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
        className="bg-[#0A0A0A] bg-dark-grid py-16 text-white md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SpotlightCard className="rounded-3xl border border-white/10 bg-[#111111]/90 p-6 sm:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF7A5C]">
              // Hiring or need a partner?
            </p>
            <h2
              id="archive-cta"
              className="mt-4 max-w-2xl text-[1.75rem] font-black leading-tight tracking-[-0.03em] sm:text-4xl"
            >
              Remote engineering roles and white-label agency builds.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
              For US and EU hiring managers and agency founders. Based in India
              (IST), with 4+ hours of daily overlap.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="mailto:bhaskarbhardwaj1996@gmail.com"
                className={`${CTA_LINK} bg-white text-primary hover:bg-accent-ink hover:text-white`}
              >
                <Mail className="h-4 w-4 shrink-0" />
                Email me
              </a>
              <a
                href="https://www.linkedin.com/in/bhaskar-bhardwaj-/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${CTA_LINK} border border-white/25 hover:border-accent`}
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
              </a>
              <a
                href="/resume/Bhaskar-Bhardwaj-Resume.pdf"
                download="Bhaskar-Bhardwaj-Resume.pdf"
                className={`${CTA_LINK} border border-white/25 hover:border-accent`}
              >
                Resume PDF
                <Download className="h-3.5 w-3.5" />
              </a>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </main>
  );
}