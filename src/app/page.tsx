import WaveButton from "@/components/ui/WaveButton";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Download,
  Code2,
  Gauge,
  ShoppingBag,
  CheckCircle2,
  Mail,
} from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/projects";
import { EXPERIENCE } from "@/data/experience";
import LiveTimeBadge from "@/components/LiveTimeBadge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const PROOF_METRICS = [
  { value: "4+ Years", label: "Production Experience" },
  { value: "99–100", label: "Lighthouse Perf · Aashray Homes" },
  { value: "WP · Shopify · Next.js", label: "Core Platform Stack" },
  { value: "4+ hrs Overlap", label: "US / EU Remote Ready" },
];

const CAPABILITIES = [
  {
    icon: Code2,
    title: "WordPress & PHP Architecture",
    description:
      "Custom themes, modular template architecture, custom plugins, and WooCommerce builds without heavy page-builder bloat.",
    points: [
      "Modular PHP templates & clean hook architecture",
      "Custom REST API, CRM & payment gateway integrations",
      "Database migrations, security hardening & debugging",
    ],
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce & Conversion UX",
    description:
      "Shopify Liquid and WooCommerce storefronts engineered for fast mobile discovery, clean checkout flows, and lower app bloat.",
    points: [
      "Native Shopify Liquid cart drawers & predictive search",
      "Zero-bloat UX fixes that replace paid third-party apps",
      "Mobile-first ergonomics tuned for paid-ad traffic",
    ],
  },
  {
    icon: Gauge,
    title: "Performance & Modern Delivery",
    description:
      "Systematic Core Web Vitals engineering from asset pipelines and font loading to modern React / Next.js frontends.",
    points: [
      "Verified 99/100 mobile & 100/100 desktop Lighthouse build",
      "Conditional asset enqueuing, WebP/AVIF & 0 CLS layouts",
      "Git workflows, staging QA, Vercel CI/CD & async handoffs",
    ],
  },
];

export default function HomePage() {
  return (
    <main className="pt-20">
      {/* ============ 1. HERO (ARCHITECTURAL GRID + ZERO-LCP-PENALTY CSS MOTION) ============ */}
      <section className="relative bg-swiss-grid border-b border-primary/10">
        {/* Soft radial mask so the grid fades cleanly at the edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_35%,var(--color-bg)_85%)]"
        />

        <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="animate-hero-1">
            <LiveTimeBadge />
          </div>

          <h1 className="animate-hero-slide mt-6 max-w-4xl font-sans text-[clamp(2.35rem,8vw,4.5rem)] font-medium tracking-[-0.04em] leading-[1.03] text-primary">
            Web Platform Engineer<span className="text-accent">.</span>
          </h1>

          <p className="animate-hero-slide mt-5 max-w-2xl text-[15px] sm:text-lg text-muted leading-relaxed">
            4+ years engineering fast, maintainable web platforms — from custom PHP &amp; WordPress
            architectures to Shopify storefronts and API-driven systems built for{" "}
            <span className="text-primary font-semibold">Core Web Vitals</span> and conversion.
          </p>

          <div className="animate-hero-4 mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-accent hover:-translate-y-0.5 shadow-sm"
            >
              Read Case Studies
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="https://github.com/bhaskarbhardwaj1996-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-primary/20 bg-surface px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-primary transition-all duration-300 hover:border-primary hover:-translate-y-0.5"
            >
              GitHub
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="/resume/Bhaskar-Bhardwaj-Resume.pdf"
              download="Bhaskar-Bhardwaj-Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full border border-primary/15 bg-bg/60 px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-primary/75 transition-all duration-300 hover:border-accent hover:text-accent hover:-translate-y-0.5"
            >
              Resume
              <Download className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>

          {/* Proof Strip */}
          <div className="animate-hero-4 mt-16 grid grid-cols-2 lg:grid-cols-4 border-y border-primary/10 bg-surface/65 backdrop-blur-xs divide-y lg:divide-y-0 lg:divide-x divide-primary/10">
            {PROOF_METRICS.map((item) => (
              <div key={item.label} className="py-5 px-4 lg:px-6">
                <p className="font-sans text-lg sm:text-xl font-bold tracking-tight text-primary">
                  {item.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-primary/50">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 2. SELECTED CASE STUDIES ============ */}
      <section id="work" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                // Selected Case Studies
              </p>
              <h2 className="mt-3 font-sans text-3xl sm:text-4xl md:text-5xl font-black tracking-[-0.03em] text-primary">
                Production Work, Documented.
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-primary/70 hover:text-accent transition-colors"
            >
              View All 10 Projects
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="space-y-10">
          {FEATURED_PROJECTS.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <article className="group/card grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 rounded-2xl border border-primary/10 bg-surface p-5 sm:p-8 transition-all duration-500 hover:border-primary/25 hover:shadow-[0_20px_50px_-24px_rgba(17,17,17,0.16)]">
                {/* Screenshot — Zero-Crop Viewport (handles 1080x517 to 1080x900) */}
              <div className="lg:col-span-6 flex items-center">
                <Link
                  href={`/work/${project.slug}`}
                  className="group/img block w-full overflow-hidden rounded-xl border border-primary/12 bg-bg-alt shadow-[0_16px_36px_-26px_rgba(12,12,14,0.3)]"
                >
                  {/* Browser Bar */}
                  <div className="flex items-center justify-between gap-3 border-b border-primary/10 bg-surface px-3.5 py-2">
                    <span aria-hidden="true" className="flex shrink-0 gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      <span className="h-2 w-2 rounded-full bg-primary/15" />
                      <span className="h-2 w-2 rounded-full bg-primary/15" />
                    </span>
                    <span className="min-w-0 truncate font-mono text-[11px] text-muted">
                      {new URL(project.url).hostname.replace(/^www\./, "")}
                    </span>
                    <span className="w-6 shrink-0" aria-hidden="true" />
                  </div>

                  {/* Studio Mat + object-contain = 0% cropping on every device */}
                  <div className="bg-[#ECEAE4] p-2 sm:p-2.5">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#121318]">
                      <Image
                        src={project.img}
                        alt={`${project.name} production website`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 520px"
                        priority={index === 0}
                        className="object-contain object-center transition-transform duration-700 ease-out group-hover/img:scale-[1.02]"
                      />
                    </div>
                  </div>
                </Link>
              </div>

                {/* Engineering Details */}
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                        0{index + 1} · {project.category}
                      </span>
                      <span className="text-primary/25">/</span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary/55">
                        {project.role}
                      </span>
                    </div>

                    <h3 className="mt-3 font-sans text-2xl sm:text-3xl font-bold tracking-tight text-primary transition-colors duration-300 group-hover/card:text-accent">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-primary/65 leading-relaxed">
                      {project.summary}
                    </p>

                    {project.metrics && (
                      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-lg border border-primary/10 bg-bg/70 px-3.5 py-2.5 transition-colors duration-300 group-hover/card:border-primary/15"
                          >
                            <p className="font-mono text-sm font-bold text-primary">
                              {metric.value}
                            </p>
                            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-primary/50">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-primary/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-primary/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-primary/10 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/work/${project.slug}`}
                      className="group/btn inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-accent"
                    >
                      Read Breakdown
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Link>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/ext inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-primary/70 hover:text-accent transition-colors"
                    >
                      Live Site
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ 3. ENGINEERING CAPABILITIES (DARK SPOTLIGHT SECTION) ============ */}
      <section id="capabilities" className="relative bg-[#0A0A0A] bg-dark-grid text-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                // Engineering Standards
              </p>
              <h2 className="mt-3 font-sans text-3xl sm:text-4xl md:text-5xl font-black tracking-[-0.03em]">
                Built for Teams That Care About Code &amp; Speed.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/60 leading-relaxed">
                No bloated templates or guesswork. I ship maintainable codebases, clean Git
                histories, and measurable performance improvements across WordPress, Shopify, and
                modern web stacks.
              </p>
            </div>
          </Reveal>

          <StaggerGroup className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <StaggerItem key={cap.title} className="h-full">
                  <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-[#111111]/90 p-7 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-accent">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="mt-6 font-sans text-xl font-bold tracking-tight">
                        {cap.title}
                      </h3>
                      <p className="mt-3 text-sm text-white/60 leading-relaxed">
                        {cap.description}
                      </p>
                    </div>

                    <ul className="mt-6 pt-5 border-t border-white/10 space-y-2.5">
                      {cap.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-white/75"
                        >
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Remote Readiness Bar */}
          <Reveal delay={0.1}>
            <SpotlightCard className="mt-10 rounded-2xl border border-white/10 bg-[#111111]/90 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Remote Collaboration Protocol
                </p>
                <p className="mt-2 text-sm sm:text-base text-white/75 max-w-2xl">
                  Experienced working asynchronously with founders, designers, and marketing teams.
                  Clean PRs, staging verification, documented handoffs, and 4+ hours daily overlap
                  with EU &amp; US Eastern schedules.
                </p>
              </div>
              <a
                href="https://github.com/bhaskarbhardwaj1996-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="group shrink-0 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-accent hover:text-accent"
              >
                Inspect GitHub
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>

      {/* ============ 4. EXPERIENCE TIMELINE ============ */}
      <section
        id="experience"
        className="mx-auto max-w-6xl px-6 py-20 md:py-28 border-b border-primary/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                  // Career History
                </p>
                <h2 className="mt-3 font-sans text-3xl sm:text-4xl font-black tracking-[-0.03em] text-primary">
                  4+ Years Shipping Production Sites.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-primary/60 leading-relaxed">
                  Consistent delivery across software companies and digital agencies — owning custom
                  themes, e-commerce engineering, API integrations, and site reliability.
                </p>
                <a
                  href="/resume/Bhaskar-Bhardwaj-Resume.pdf"
                  download="Bhaskar-Bhardwaj-Resume.pdf"
                  className="group mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-primary hover:text-accent transition-colors"
                >
                  <Download className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                  Download Full Resume
                </a>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <StaggerGroup className="border-l border-primary/15 pl-7 sm:pl-10 space-y-12">
              {EXPERIENCE.map((item) => (
                <StaggerItem key={item.id} className="group/exp relative">
                  <span
                    className="absolute -left-[34px] sm:-left-[46px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-bg transition-all duration-300 group-hover/exp:border-accent group-hover/exp:bg-accent group-hover/exp:scale-125"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                      {item.period}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary/45">
                      {item.location}
                    </span>
                  </div>
                  <h3 className="mt-2 font-sans text-xl sm:text-2xl font-bold tracking-tight text-primary">
                    {item.role}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary/60 mt-0.5">
                    {item.company}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm sm:text-base text-primary/70 leading-relaxed">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* ============ 5. CONTACT CTA (ZERO MOBILE OVERFLOW) ============ */}
      <section id="contact" className="bg-bg-alt py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <Reveal>
            <SpotlightCard className="relative rounded-3xl border border-white/12 bg-dark bg-dark-grid text-white p-6 sm:p-12 md:p-16 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_95%_0%,rgba(235,58,20,0.22),transparent_70%)]"
              />
              <div className="relative min-w-0">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FF7A5C]">
                  // Contact
                </p>
                <h2 className="mt-4 max-w-2xl font-sans text-[clamp(1.85rem,6vw,3.25rem)] font-black tracking-[-0.035em] leading-[1.08]">
                  Hiring for a remote engineering role or need a reliable technical partner?
                </h2>
                <p className="mt-4 max-w-xl text-[15px] sm:text-base text-white/75 leading-relaxed">
                  Reach out directly via email or LinkedIn. I typically reply within a few hours
                  with clear next steps.
                </p>

                <p className="mt-5 font-mono text-xs sm:text-sm text-white/85 break-all">
                  Direct:{" "}
                  <a
                    href="mailto:bhaskarbhardwaj1996@gmail.com"
                    className="underline decoration-accent/60 underline-offset-4 hover:text-[#FF7A5C]"
                  >
                    bhaskarbhardwaj1996@gmail.com
                  </a>
                </p>

                <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <CopyEmailButton variant="light" className="w-full sm:w-auto" />
                  <WaveButton
                    href="mailto:bhaskarbhardwaj1996@gmail.com"
                    variant="dark-outline"
                    className="w-full sm:w-auto"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    Open Mail App
                  </WaveButton>
                  <WaveButton
                    href="https://www.linkedin.com/in/bhaskar-bhardwaj-/"
                    external
                    variant="dark-outline"
                    className="w-full sm:w-auto"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </WaveButton>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>
    </main>
  );
}