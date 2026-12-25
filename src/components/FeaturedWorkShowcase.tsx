"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import WaveButton from "@/components/ui/WaveButton";
import { Reveal } from "@/components/motion/Reveal";

function getDomain(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

function FramedPreview({
  project,
  priority,
}: {
  project: Project;
  priority: boolean;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group/img block overflow-hidden rounded-2xl border border-primary/12 bg-bg-alt shadow-[0_18px_40px_-28px_rgba(12,12,14,0.35)]"
    >
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-primary/10 bg-surface px-3.5 py-2.5">
        <span aria-hidden="true" className="flex shrink-0 gap-1.5">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="h-2 w-2 rounded-full bg-primary/15" />
          <span className="h-2 w-2 rounded-full bg-primary/15" />
        </span>
        <span className="min-w-0 truncate font-mono text-[11px] text-muted">
          {getDomain(project.url)}
        </span>
        <span className="w-8 shrink-0" aria-hidden="true" />
      </div>

      {/* Zero-Crop Studio Mat (handles 1080x517 through 1080x900 without slicing edges) */}
      <div className="p-2 sm:p-2.5 bg-[#ECEAE4]">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#121318]">
          <Image
            src={project.img}
            alt={`${project.name} production website`}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 86vw, 520px"
            className="object-contain object-center transition-transform duration-700 ease-out motion-safe:group-hover/img:scale-[1.02]"
          />
        </div>
      </div>
    </Link>
  );
}

function CaseStudyCardBody({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const verified = project.caseStudy?.outcomeType === "verified";

  return (
    <div className="flex flex-1 flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${
              verified
                ? "border-[#059669]/30 bg-[#ECFDF5] text-[#047857]"
                : "border-accent/25 bg-accent-soft text-accent-ink"
            }`}
          >
            0{index + 1} · {project.category}
          </span>
          <span className="font-mono text-xs text-muted">{project.role}</span>
        </div>

        <h3 className="mt-3.5 font-sans text-2xl sm:text-3xl font-black tracking-[-0.03em] text-primary transition-colors duration-300 group-hover/card:text-accent-ink">
          {project.name}
        </h3>

        <p className="mt-2.5 text-[15px] sm:text-base text-muted leading-relaxed">
          {project.summary}
        </p>

        {project.metrics && (
          <dl className="mt-5 grid grid-cols-2 gap-2.5">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className={`rounded-xl border px-3.5 py-2.5 ${
                  verified
                    ? "border-[#059669]/25 bg-[#ECFDF5]/80"
                    : "border-primary/10 bg-bg"
                }`}
              >
                <dd
                  className={`font-mono text-sm sm:text-base font-bold ${
                    verified ? "text-[#047857]" : "text-primary"
                  }`}
                >
                  {metric.value}
                </dd>
                <dt className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  {metric.label}
                </dt>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-primary/15 bg-bg px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-primary/10 flex flex-wrap items-center gap-3">
        <WaveButton href={`/work/${project.slug}`} variant="primary" className="w-full sm:w-auto">
          Read Breakdown
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </WaveButton>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/ext inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-1.5 rounded-full border border-primary/15 px-5 font-mono text-xs uppercase tracking-[0.12em] text-primary hover:border-accent hover:text-accent-ink transition-colors"
        >
          Live Site
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}

export default function FeaturedWorkShowcase({
  projects,
}: {
  projects: Project[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  function scrollToSlide(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.children;
    const target = cards[index] as HTMLElement | undefined;
    if (!target) return;
    track.scrollTo({
      left: target.offsetLeft - (track.clientWidth - target.clientWidth) / 2,
      behavior: "smooth",
    });
    setActive(index);
  }

  // Track active slide on scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let minDist = Infinity;
      Array.from(track.children).forEach((child, i) => {
        const el = child as HTMLElement;
        const elCenter = el.offsetLeft + el.clientWidth / 2;
        const dist = Math.abs(center - elCenter);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      setActive(closest);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  // Gentle auto-advance on mobile ONLY until the user touches or interacts
  useEffect(() => {
    if (paused) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || reduce.matches) return;

    const id = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % projects.length;
        scrollToSlide(next);
        return next;
      });
    }, 5500);

    return () => clearInterval(id);
  }, [paused, projects.length]);

  return (
    <>
      {/* ============ MOBILE (< lg): HORIZONTAL SCROLL-SNAP PEEK DECK ============ */}
      <div className="lg:hidden">
        <div
          ref={trackRef}
          onTouchStart={() => setPaused(true)}
          onPointerDown={() => setPaused(true)}
          className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-4 snap-x snap-mandatory no-scrollbar"
        >
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="group/card w-[86vw] max-w-[420px] shrink-0 snap-center flex flex-col gap-5 rounded-2xl border border-primary/12 bg-surface p-4 sm:p-5 shadow-[0_14px_34px_-22px_rgba(12,12,14,0.22)]"
            >
              <FramedPreview project={project} priority={index === 0} />
              <CaseStudyCardBody project={project} index={index} />
            </article>
          ))}
        </div>

        {/* Mobile Controls: Dots + Prev/Next */}
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Case study slides">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                aria-label={`View ${p.name}`}
                aria-selected={active === i}
                onClick={() => {
                  setPaused(true);
                  scrollToSlide(i);
                }}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  active === i ? "w-8 bg-accent" : "w-2.5 bg-primary/20"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous case study"
              onClick={() => {
                setPaused(true);
                scrollToSlide((active - 1 + projects.length) % projects.length);
              }}
              className="h-11 w-11 rounded-full border border-primary/15 bg-surface flex items-center justify-center text-primary active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next case study"
              onClick={() => {
                setPaused(true);
                scrollToSlide((active + 1) % projects.length);
              }}
              className="h-11 w-11 rounded-full border border-primary/15 bg-surface flex items-center justify-center text-primary active:scale-95"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ============ DESKTOP (lg+): EDITORIAL 2-COLUMN ROWS ============ */}
      <div className="hidden lg:block space-y-10">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.05}>
            <article className="group/card grid grid-cols-12 gap-10 rounded-3xl border border-primary/12 bg-surface p-8 transition-all duration-500 hover:border-accent/40 hover:shadow-[0_28px_60px_-30px_rgba(12,12,14,0.2)]">
              <div className="col-span-6 flex items-center">
                <div className="w-full">
                  <FramedPreview project={project} priority={index === 0} />
                </div>
              </div>
              <div className="col-span-6 flex flex-col">
                <CaseStudyCardBody project={project} index={index} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}