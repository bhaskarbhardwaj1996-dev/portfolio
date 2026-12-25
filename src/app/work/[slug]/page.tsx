import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { FEATURED_PROJECTS, type Project } from "@/data/projects";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import ProofViewer from "@/components/ProofViewer";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

// Only the featured slugs exist. Anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({ slug: project.slug }));
}

function getCaseStudy(slug: string) {
  return FEATURED_PROJECTS.find((project) => project.slug === slug);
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
  "inline-flex items-center rounded-full border border-accent/25 bg-accent/[0.06] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-accent-ink";

const VERIFIED_PILL =
  "inline-flex items-center rounded-full border border-[#059669]/30 bg-[#ECFDF5] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#047857]";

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
      <h2 className="mt-4 text-[1.75rem] font-black leading-tight tracking-[-0.03em] sm:text-4xl">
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
      className={`group relative block min-w-0 overflow-hidden px-6 py-10 transition-colors hover:bg-accent/[0.06] sm:py-14 ${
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
        className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-primary/65 ${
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
      <span className="mt-3 block text-2xl font-black tracking-[-0.03em] group-hover:text-accent-ink sm:text-3xl">
        {project.name}
      </span>
      <span className="mt-1 block text-sm text-primary/65">{project.category}</span>
    </Link>
  );
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const index = FEATURED_PROJECTS.findIndex((item) => item.slug === slug);
  const project = FEATURED_PROJECTS[index];
  if (!project?.caseStudy) notFound();

  const { outcomeType, verification, problem, architecture, outcomes, audits } =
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

  return (
    <main className="pt-20">
      {/* ============ HERO ============ */}
      <header className="relative border-b border-primary/10 bg-swiss-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_90%_0%,rgba(235,58,20,0.12),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-6xl px-6 pb-12 pt-6 md:pb-16 md:pt-10">
          <Link
            href="/#work"
            className="animate-hero-1 group inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-primary/70 transition-colors hover:text-accent-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover:-translate-x-1" />
            All case studies
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-6">
              <p className="animate-hero-1">
                <span className={PILL}>
                  Case {String(index + 1).padStart(2, "0")} · {project.category}
                </span>
              </p>
              <h1 className="animate-hero-slide mt-5 text-[clamp(2.5rem,7vw,4.25rem)] font-black leading-[1.02] tracking-[-0.04em]">
                {project.name}
                <span className="text-accent">.</span>
              </h1>
              <p className="animate-hero-slide mt-5 max-w-xl text-base leading-relaxed text-primary/70 sm:text-lg">
                {project.summary}
              </p>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="animate-hero-4 group mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-mono text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent-ink"
              >
                Visit live site
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
              </a>
            </div>

            {/* Never animated: this is the likely LCP element */}
            <div className="min-w-0 lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-primary/10 bg-surface shadow-[0_35px_70px_-45px_rgba(17,17,17,0.5)]">
                <Image
                  src={project.img}
                  alt={`${project.name} website`}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1152px) 540px, (min-width: 1024px) 48vw, calc(100vw - 48px)"
                  className="object-cover object-top"
                />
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
                  style={{ animationDelay: `${0.24 + i * 0.07}s` }}
                  className={`animate-hero-4 flex min-w-0 flex-col-reverse justify-end rounded-2xl border p-4 sm:p-5 ${LIFT} hover:border-accent/50 ${
                    verified
                      ? "border-[#059669]/25 bg-[#ECFDF5]"
                      : "border-accent/25 bg-accent/[0.06]"
                  }`}
                >
                  <dt className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-primary/70">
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
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 md:py-20 lg:grid-cols-12">
        <aside className="min-w-0 lg:col-span-3">
          <div className="rounded-2xl border border-accent/25 bg-accent/[0.04] p-5 lg:sticky lg:top-28">
            <dl className="space-y-4">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary/65">
                  Role
                </dt>
                <dd className="mt-1 text-sm font-semibold">{project.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary/65">
                  Stack
                </dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-primary/15 bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-primary/75"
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
                  className="group flex min-h-11 items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-primary/70 hover:text-accent-ink"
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
              <p className="mt-6 border-l-2 border-accent pl-5 text-lg leading-relaxed text-primary/80 sm:pl-7 sm:text-2xl sm:leading-relaxed">
                {problem}
              </p>
            </Reveal>
          </section>

          {/* 02 Architecture */}
          <section
            id="architecture"
            className="relative scroll-mt-28 overflow-hidden rounded-3xl bg-[#0A0A0A] bg-dark-grid p-5 text-white sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_40%_at_0%_0%,rgba(235,58,20,0.22),transparent_70%)]"
            />
            <div className="relative">
              <Reveal>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF7A5C]">
                  02 · Technical Architecture
                </p>
                <h2 className="mt-4 text-[1.75rem] font-black leading-tight tracking-[-0.03em] sm:text-4xl">
                  How it was built
                </h2>
              </Reveal>

              <StaggerGroup className="mt-8 space-y-4">
                {architecture.map((item, i) => (
                  <StaggerItem key={item}>
                    <div className={LIFT}>
                      <SpotlightCard className="rounded-2xl border border-white/10 bg-[#111111]/90 p-5 hover:border-accent/50! sm:flex sm:gap-6 sm:p-6">
                        <span className="inline-flex h-fit shrink-0 rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-xs text-[#FF7A5C]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="mt-3 min-w-0 text-[15px] leading-relaxed text-white/80 sm:mt-0">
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
                      verified ? "border-[#059669]/25" : "border-primary/10"
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        verified ? "text-[#059669]" : "text-accent"
                      }`}
                    />
                    <p className="min-w-0 text-[15px] leading-relaxed text-primary/80">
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
            )}

            <Reveal>
              <Link
                href="/#contact"
                className="group mt-10 inline-flex min-h-12 items-center gap-2 rounded-full border border-primary/20 bg-surface px-6 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent-ink"
              >
                Discuss a similar build
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </section>
        </div>
      </div>

      {/* ============ PREVIOUS / NEXT ============ */}
      <nav aria-label="More case studies" className="border-y border-primary/10 bg-surface">
        <div className="mx-auto grid max-w-6xl divide-y divide-primary/10 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <PagerCard project={previous} direction="previous" />
          <PagerCard project={next} direction="next" />
        </div>
      </nav>
    </main>
  );
}