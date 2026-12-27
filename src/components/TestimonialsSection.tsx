"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Quote,
} from "lucide-react";
import type { Testimonial } from "@/data/testimonials";
import { Reveal } from "@/components/motion/Reveal";

function TestimonialCard({
  item,
  single,
}: {
  item: Testimonial;
  single: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className={`relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-primary/12 bg-surface shadow-[0_24px_56px_-36px_rgba(12,12,14,0.22)] transition-colors duration-300 hover:border-accent/35 ${
        single ? "lg:grid lg:grid-cols-12" : ""
      }`}
    >
      {/* Left / Top Client Dossier Rail */}
      <div
        className={`flex flex-col justify-between gap-6 border-b border-primary/10 bg-bg p-6 sm:p-8 ${
          single ? "lg:col-span-4 lg:border-b-0 lg:border-r" : ""
        }`}
      >
        <div>
          <div className="flex items-center gap-3.5">
            <div
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/15 bg-dark font-mono text-sm font-bold tracking-wider text-white"
            >
              {item.initials}
            </div>
            <div className="min-w-0">
              <p className="font-sans text-base font-bold tracking-tight text-primary">
                {item.author}
              </p>
              <p className="text-sm text-muted">
                {item.role}, {item.company}
              </p>
            </div>
          </div>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#059669]/30 bg-[#ECFDF5] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#047857]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            Verified Client
          </div>

          <ul className="mt-5 flex flex-wrap gap-2">
            {item.highlights.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-primary/15 bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <a
          href={item.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-primary/12 bg-surface px-4 py-2.5 font-mono text-xs text-primary transition-colors hover:border-accent hover:text-accent-ink"
        >
          <span className="truncate">{item.projectDomain}</span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
        </a>
      </div>

      {/* Right / Bottom Verbatim Endorsement */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-8 md:p-10 ${
          single ? "lg:col-span-8" : ""
        }`}
      >
        <div>
          <Quote
            aria-hidden="true"
            className="h-8 w-8 text-accent/35"
            strokeWidth={1.75}
          />

          <blockquote className="mt-4 font-sans text-lg sm:text-xl md:text-[22px] font-medium leading-relaxed tracking-[-0.015em] text-primary">
            “{item.quote}”
          </blockquote>

          {/* Expandable Full Client Letter (0 CLS on initial load) */}
          {expanded && (
            <div className="mt-6 space-y-3.5 border-t border-primary/10 pt-5 text-[15px] leading-relaxed text-muted">
              {item.fullReview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 pt-5 border-t border-primary/10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex min-h-11 items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-ink hover:text-primary transition-colors"
          >
            {expanded ? "Show summary" : "Read full client letter"}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>

          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Unedited Review
          </span>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsSection({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const hasMultiple = testimonials.length > 1;

  function scrollToSlide(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const target = track.children[index] as HTMLElement | undefined;
    if (!target) return;
    track.scrollTo({
      left: target.offsetLeft - (track.clientWidth - target.clientWidth) / 2,
      behavior: "smooth",
    });
    setActive(index);
  }

  useEffect(() => {
    if (!hasMultiple) return;
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let minDist = Infinity;
      Array.from(track.children).forEach((child, i) => {
        const el = child as HTMLElement;
        const dist = Math.abs(center - (el.offsetLeft + el.clientWidth / 2));
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      setActive(closest);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [hasMultiple]);

  if (testimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-bg-alt border-b border-primary/10 py-16 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">
                // Client Endorsement
              </p>
              <h2
                id="testimonials-heading"
                className="mt-3 font-sans text-[clamp(2rem,6vw,3.25rem)] font-black leading-[1.06] tracking-[-0.035em] text-primary"
              >
                Trusted Under Real Deadlines.
              </h2>
            </div>

            {hasMultiple && (
              <div className="hidden lg:flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    scrollToSlide(
                      (active - 1 + testimonials.length) % testimonials.length
                    )
                  }
                  className="h-11 w-11 rounded-full border border-primary/15 bg-surface flex items-center justify-center text-primary hover:border-accent hover:text-accent-ink transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    scrollToSlide((active + 1) % testimonials.length)
                  }
                  className="h-11 w-11 rounded-full border border-primary/15 bg-surface flex items-center justify-center text-primary hover:border-accent hover:text-accent-ink transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </Reveal>

        {!hasMultiple ? (
          <Reveal delay={0.05}>
            <TestimonialCard item={testimonials[0]} single />
          </Reveal>
        ) : (
          <>
            {/* Mobile & Multi-Review Horizontal Scroll-Snap Deck */}
            <div
              ref={trackRef}
              className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-4 snap-x snap-mandatory no-scrollbar lg:mx-0 lg:px-0 lg:gap-6"
            >
              {testimonials.map((item) => (
                <div
                  key={item.id}
                  className="w-[86vw] max-w-[540px] shrink-0 snap-center lg:w-[calc(50%-12px)] lg:max-w-none"
                >
                  <TestimonialCard item={item} single={false} />
                </div>
              ))}
            </div>

            {/* Mobile Pagination Dots + Arrows */}
            <div className="mt-4 flex items-center justify-between gap-4 lg:hidden">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Client reviews"
              >
                {testimonials.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`View review from ${item.author}`}
                    aria-selected={active === i}
                    onClick={() => scrollToSlide(i)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      active === i ? "w-8 bg-accent" : "w-2.5 bg-primary/20"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    scrollToSlide(
                      (active - 1 + testimonials.length) % testimonials.length
                    )
                  }
                  className="h-11 w-11 rounded-full border border-primary/15 bg-surface flex items-center justify-center text-primary active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    scrollToSlide((active + 1) % testimonials.length)
                  }
                  className="h-11 w-11 rounded-full border border-primary/15 bg-surface flex items-center justify-center text-primary active:scale-95"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}