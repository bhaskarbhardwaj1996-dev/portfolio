import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FEATURED_PROJECTS, type Project } from "@/data/projects";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import ProofViewer from "@/components/ProofViewer";
import WaveButton from "@/components/ui/WaveButton";

const SITE_URL = "https://www.bhaskardev.com";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({ slug: project.slug }));
}

function getCaseStudy(slug: string) {
  return FEATURED_PROJECTS.find((project) => project.slug === slug);
}

function getDomain(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) return {};

  const title = `${project.name} Case Study | Bhaskar Bhardwaj`;
  const path = `/work/${project.slug}`;

  return {
    title: { absolute: title },
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: "Bhaskar Bhardwaj",
      locale: "en_US",
      title,
      description: project.summary,
      url: path,
      images: [{ url: project.img, alt: `${project.name} website` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: [project.img],
    },
  };
}

const PILL =
  "inline-flex items-center rounded-full border border-accent/25 bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent-ink";

const VERIFIED_PILL =
  "inline-flex items-center rounded-full border border-[#059669]/30 bg-[#ECFDF5] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#047857]";

const LIFT =
  "transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:hover:-translate-y-0.5";

function SectionHeading({
  step,
  label,
  title,
  verified = false,
}: {
  step: string;
  label: string;
  title: string;
  verified?: boolean;
}) {
  return (
    <Reveal>
      <p className={verified ? VERIFIED_PILL : PILL}>
        {step} · {label}
      </p>
      <h2 className="mt-4 text-[clamp(1.75rem,5vw,2.5rem)] font-black leading-tight tracking-[-0.03em] text-primary">
        {title}
      </h2>
    </Reveal>
  );
}

function PagerCard({
  project,
  direction,
}: {
  project: Project;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group relative block min-w-0 overflow-hidden px-6 py-10 transition-colors hover:bg-accent-soft/70 sm:py-14 ${
        isNext ? "text-right" : ""
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-0.5 scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 ${
          isNext ? "origin-right" : "origin-left"
        }`}
      />
      <span
        className={`flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted ${
          isNext ? "justify-end" : ""
        }`}
      >
        {!isNext && (
          <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover:-translate-x-1" />
        )}
        {isNext ? "Next case study" : "Previous case study"}
        {isNext && (
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
        )}
      </span>
      <span className="mt-3 block text-2xl font-black tracking-[-0.03em] text-primary group-hover:text-accent-ink sm:text-3xl">
        {project.name}
      </span>
      <span className="mt-1 block text-sm text-muted">{project.category}</span>
    </Link>
  );
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const index = FEATURED_PROJECTS.findIndex((item) => item.slug === slug);
  const project = FEATURED_PROJECTS[index];
  if (!project?.caseStudy) notFound();

  const { outcomeType, verification, problem, architecture, outcomes, audits, auditSummary } =
    project.caseStudy;
  const verified = outcomeType === "verified";
  const metrics = project.metrics ?? [];

  const total = FEATURED_PROJECTS.length;
  const previous = FEATURED_PROJECTS[(index - 1 + total) % total];
  const next = FEATURED_PROJECTS[(index + 1) % total];

  const sections = [
    { id: "problem", label: "Problem" },
    { id: "architecture", label: "Architecture" },
    { id: "outcome", label: verified ? "Verified Outcome" : "What Shipped" },
  ];

  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${SITE_URL}/work/${project.slug}#article`,
        headline: `${project.name} — Engineering Case Study`,
        description: project.summary,
        image: `${SITE_URL}${project.img}`,
        url: `${SITE_URL}/work/${project.slug}`,
        author: { "@id": `${SITE_URL}/#person` },
        publisher: { "@id": `${SITE_URL}/#person` },
        mainEntityOfPage: `${SITE_URL}/work/${project.slug}`,
        keywords: project.stack.join(", "),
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
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: `${SITE_URL}/work/${project.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <main className="pt-[72px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(caseStudyJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* ============ HERO ============ */}
      <header className="relative border-b border-primary/10 bg-bg bg-swiss-grid overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_90%_0%,rgba(235,58,20,0.12),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-6 pb-12 pt-6 md:pb-16 md:pt-10">
          <Link
            href="/#work"
            className="animate-hero-1 group inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover:-translate-x-1" />
            All case studies
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-6">
              <p className="animate-hero-1">
                <span className={PILL}>
                  Case {String(index + 1).padStart(2, "0")} · {project.category}
                </span>
              </p>
              <h1 className="animate-hero-slide mt-5 text-[clamp(2.35rem,7.5vw,4.25rem)] font-black leading-[1.03] tracking-[-0.04em] text-primary">
                {project.name}
                <span className="text-accent">.</span>
              </h1>
              <p className="animate-hero-slide mt-5 max-w-xl text-[15px] sm:text-lg leading-relaxed text-muted">
                {project.summary}
              </p>
              <div className="animate-hero-4 mt-7">
                <WaveButton href={project.url} external variant="primary" className="w-full sm:w-auto">
                  Visit Live Site
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                </WaveButton>
              </div>
            </div>

            {/* Zero-Crop Browser Frame — never animated so LCP paints immediately */}
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-primary/12 bg-bg-alt shadow-[0_32px_64px_-40px_rgba(12,12,14,0.45)]">
                <div className="flex items-center justify-between gap-3 border-b border-primary/10 bg-surface px-4 py-2.5">
                  <span aria-hidden="true" className="flex shrink-0 gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    <span className="h-2 w-2 rounded-full bg-primary/15" />
                    <span className="h-2 w-2 rounded-full bg-primary/15" />
                  </span>
                  <span className="min-w-0 truncate font-mono text-[11px] text-muted">
                    {getDomain(project.url)}
                  </span>
                  <span className="w-6 shrink-0" aria-hidden="true" />
                </div>
                <div className="bg-[#ECEAE4] p-2 sm:p-2.5">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#121318]">
                    <Image
                      src={project.img}
                      alt={`${project.name} website`}
                      fill
                      loading="eager"
                      fetchPriority="high"
                      sizes="(min-width: 1152px) 520px, (min-width: 1024px) 46vw, calc(100vw - 40px)"
                      className="object-contain object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ============ TELEMETRY BAR ============ */}
          {metrics.length > 0 && (
            <dl
              className={`mt-10 grid grid-cols-2 gap-3 ${
                metrics.length === 4
                  ? "lg:grid-cols-4"
                  : "sm:grid-cols-3 [&>*:last-child]:col-span-2 sm:[&>*:last-child]:col-span-1"
              }`}
            >
              {metrics.map((metric, i) => (
                <div
                  key={metric.label}
                  style={{ animationDelay: `${0.16 + i * 0.06}s` }}
                  className={`animate-hero-4 flex min-w-0 flex-col-reverse justify-end rounded-2xl border p-4 sm:p-5 ${LIFT} hover:border-accent/50 ${
                    verified
                      ? "border-[#059669]/25 bg-[#ECFDF5]"
                      : "border-accent/25 bg-accent-soft"
                  }`}
                >
                  <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    {metric.label}
                  </dt>
                  <dd
                    className={`font-mono text-lg font-bold sm:text-2xl ${
                      verified ? "text-[#047857]" : "text-primary"
                    }`}
                  >
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>

      {/* ============ BODY: SPEC RAIL + STORY ============ */}
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 py-14 md:py-20 lg:grid-cols-12">
        <aside className="min-w-0 lg:col-span-3">
          <div className="rounded-2xl border border-primary/12 bg-surface p-5 lg:sticky lg:top-28 shadow-[0_14px_30px_-24px_rgba(12,12,14,0.18)]">
            <dl className="space-y-4">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Role
                </dt>
                <dd className="mt-1 text-sm font-bold text-primary">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Stack
                </dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-primary/15 bg-bg px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            <nav
              aria-label="Case study sections"
              className="mt-5 hidden border-t border-primary/10 pt-3 lg:block"
            >
              {sections.map((section, i) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group flex min-h-11 items-center justify-between font-mono text-xs uppercase tracking-[0.1em] text-muted hover:text-accent-ink"
                >
                  0{i + 1} {section.label}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="min-w-0 space-y-16 md:space-y-24 lg:col-span-9">
          {/* 01 Problem */}
          <section id="problem" className="scroll-mt-28">
            <SectionHeading step="01" label="Problem" title="What needed solving" />
            <Reveal delay={0.08}>
              <p className="mt-6 border-l-2 border-accent pl-5 text-lg leading-relaxed text-primary/85 sm:pl-7 sm:text-2xl sm:leading-relaxed">
                {problem}
              </p>
            </Reveal>
          </section>

          {/* 02 Architecture */}
          <section
            id="architecture"
            className="relative scroll-mt-28 overflow-hidden rounded-3xl bg-dark bg-dark-grid p-5 text-white sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_40%_at_0%_0%,rgba(235,58,20,0.22),transparent_70%)]"
            />
            <div className="relative">
              <Reveal>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A5C]">
                  02 · Technical Architecture
                </p>
                <h2 className="mt-4 text-[clamp(1.75rem,5vw,2.5rem)] font-black leading-tight tracking-[-0.03em]">
                  How it was built
                </h2>
              </Reveal>

              <StaggerGroup className="mt-8 space-y-4">
                {architecture.map((item, i) => (
                  <StaggerItem key={item}>
                    <div className={LIFT}>
                      <SpotlightCard className="rounded-2xl border border-white/12 bg-[#13151C]/90 p-5 hover:border-accent/50! sm:flex sm:gap-6 sm:p-6">
                        <span className="inline-flex h-fit shrink-0 rounded-md border border-accent/30 bg-accent/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#FF7A5C]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-3 min-w-0 text-[15px] leading-relaxed text-white/85 sm:mt-0">
                          {item}
                        </p>
                      </SpotlightCard>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </section>

          {/* 03 Outcome */}
          <section id="outcome" className="scroll-mt-28">
            <SectionHeading
              step="03"
              label={verified ? "Verified Outcome" : "What Shipped"}
              title={verified ? "Measured results" : "Delivered in production"}
              verified={verified}
            />

            <StaggerGroup className="mt-8 grid gap-3 md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2">
              {outcomes.map((item) => (
                <StaggerItem key={item} className="h-full min-w-0">
                  <div
                    className={`flex h-full items-start gap-3 rounded-2xl border bg-surface p-5 ${LIFT} hover:border-accent/50 ${
                      verified ? "border-[#059669]/25" : "border-primary/12"
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        verified ? "text-[#059669]" : "text-accent"
                      }`}
                    />
                    <p className="min-w-0 text-[15px] leading-relaxed text-primary/85">
                      {item}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {audits && (
              <Reveal className="mt-10">
                <ProofViewer audits={audits} source={verification} />
              </Reveal>
            )},

            {!audits && auditSummary && (
              <Reveal className="mt-10">
                <div className="overflow-hidden rounded-3xl border border-[#059669]/25 bg-surface shadow-[0_24px_60px_-42px_rgba(5,150,105,0.45)]">
                  <div className="border-b border-primary/10 bg-[#ECFDF5] px-5 py-3.5 sm:px-6 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#047857]">
                      <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                      PageSpeed Insights Telemetry
                    </span>
                    <span className="font-mono text-[11px] text-[#047857]/90">
                      96 A11y · 100 BP · 100 SEO · 3/3 Agentic
                    </span>
                  </div>

                  <div className="divide-y divide-primary/10">
                    {auditSummary.map((row) => (
                      <div key={row.id} className="p-5 sm:p-6">
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                            {row.label} Audit
                          </h3>
                          <span className="rounded-full border border-[#059669]/30 bg-[#ECFDF5] px-3 py-0.5 font-mono text-xs font-bold text-[#047857]">
                            {row.performance} / 100
                          </span>
                        </div>
                        <dl className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {row.readout.map((metric) => (
                            <div
                              key={`${row.id}-${metric.label}`}
                              className="flex flex-col-reverse rounded-xl border border-primary/10 bg-bg px-3 py-2.5"
                            >
                              <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                                {metric.label}
                              </dt>
                              <dd className="font-mono text-sm font-bold text-primary">
                                {metric.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ))}
                  </div>

                  {verification && (
                    <p className="border-t border-primary/10 bg-bg px-5 py-3 font-mono text-[11px] text-muted sm:px-6">
                      Source: {verification}
                    </p>
                  )}
                </div>
              </Reveal>
            )}

            <Reveal>
              <div className="mt-10">
                <WaveButton href="/#contact" variant="outline" className="w-full sm:w-auto">
                  Discuss a similar build
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
                </WaveButton>
              </div>
            </Reveal>
          </section>
        </div>
      </div>

      {/* ============ PREVIOUS / NEXT ============ */}
      <nav aria-label="More case studies" className="border-t border-primary/10 bg-surface">
        <div className="mx-auto grid max-w-6xl divide-y divide-primary/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <PagerCard project={previous} direction="previous" />
          <PagerCard project={next} direction="next" />
        </div>
      </nav>
    </main>
  );
}