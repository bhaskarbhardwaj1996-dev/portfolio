"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from "lucide-react";
import type { Project, ProjectCategory } from "@/data/projects";
import WaveButton from "@/components/ui/WaveButton";

const SWISS_EASE = [0.16, 1, 0.3, 1] as const;
const SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;

type Filter = "All" | ProjectCategory;
type View = "grid" | "index";

const FILTERS: Filter[] = [
  "All",
  "Real Estate",
  "E-commerce",
  "Agency & Corporate",
  "Healthcare",
];

function getDomain(url: string) {
  return new URL(url).hostname.replace(/^www\./, "");
}

function getBadge(project: Project) {
  if (!project.featured || !project.caseStudy) return null;
  const { outcomeType, audits, auditSummary } = project.caseStudy;
  const verified = outcomeType === "verified";
  const score =
    audits?.find((audit) => audit.id === "mobile")?.score ??
    auditSummary?.find((audit) => audit.id === "mobile")?.performance;
  return {
    verified,
    text: verified && score ? `Case Study · ${score} Mobile Perf` : "Case Study",
  };
}

function Badge({ project }: { project: Project }) {
  const badge = getBadge(project);
  if (!badge) return null;
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] ${
        badge.verified
          ? "border-[#059669]/30 bg-[#ECFDF5] text-[#047857]"
          : "border-accent/25 bg-accent-soft text-accent-ink"
      }`}
    >
      {badge.text}
    </span>
  );
}

function Actions({ project }: { project: Project }) {
  return (
    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
      {project.featured && project.caseStudy && (
        <WaveButton
          href={`/work/${project.slug}`}
          variant="primary"
          ariaLabel={`Read Case Study: ${project.name}`}
          className="px-5 py-2.5 min-h-11"
        >
          Read Case Study
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
        </WaveButton>
      )}
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Live Site: ${project.name} (opens in a new tab)`}
        className="group/live inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary/20 bg-bg px-5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-primary transition-colors hover:border-accent hover:text-accent-ink"
      >
        Live Site
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover/live:-translate-y-0.5 motion-safe:group-hover/live:translate-x-0.5" />
      </a>
    </div>
  );
}

function ProjectCard({
  project,
  position,
}: {
  project: Project;
  position: number;
}) {
  const href = project.featured ? `/work/${project.slug}` : project.url;
  const external = !project.featured;

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-primary/12 bg-surface transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/45 hover:shadow-[0_28px_56px_-36px_rgba(12,12,14,0.35)] motion-safe:hover:-translate-y-1">
      {/* Browser bar */}
      <div className="flex items-center justify-between gap-3 border-b border-primary/10 bg-bg px-4 py-2.5">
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

      {/* Zero-Crop Studio Mat */}
      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        tabIndex={-1}
        aria-hidden="true"
        className="block bg-[#ECEAE4] p-2 sm:p-2.5"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#121318]">
          <Image
            src={project.img}
            alt=""
            fill
            loading={position < 2 ? "eager" : "lazy"}
            fetchPriority={position === 0 ? "high" : "auto"}
            sizes="(min-width: 1152px) 520px, (min-width: 768px) 46vw, calc(100vw - 40px)"
            className="object-contain object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-accent-ink">
            {project.category}
            <span className="text-muted"> · {project.role}</span>
          </p>
          <Badge project={project} />
        </div>
        <h2 className="mt-3 text-2xl font-black tracking-[-0.03em] text-primary transition-colors group-hover:text-accent-ink">
          {project.name}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          {project.summary}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-primary/15 bg-bg px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <Actions project={project} />
        </div>
      </div>
    </article>
  );
}

function IndexRow({ project }: { project: Project }) {
  return (
    <div className="grid grid-cols-12 items-center gap-4 px-5 py-4 transition-colors hover:bg-accent-soft/60">
      <div className="col-span-3 min-w-0">
        <h2 className="text-base font-bold tracking-tight text-primary">
          {project.name}
        </h2>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-accent-ink">
          {project.category}
        </p>
      </div>
      <p className="col-span-2 min-w-0 font-mono text-xs leading-relaxed text-muted">
        {project.stack.join(" · ")}
      </p>
      <p className="col-span-2 min-w-0 text-sm text-muted">{project.role}</p>
      <div className="col-span-5 flex justify-end">
        <Actions project={project} />
      </div>
    </div>
  );
}

export default function ProjectsArchive({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [view, setView] = useState<View>("grid");
  const rootRef = useRef<HTMLElement>(null);
  const filterRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      if (!query.matches) setView("grid");
    };
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const visible =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  const count = (value: Filter) =>
    value === "All"
      ? projects.length
      : projects.filter((project) => project.category === value).length;

  function selectFilter(value: Filter) {
    setFilter(value);
    const root = rootRef.current;
    if (root && root.getBoundingClientRect().top < 0) {
      root.scrollIntoView({ block: "start" });
    }
  }

  function handleFilterKeys(e: React.KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : -1;
    const next =
      (FILTERS.indexOf(filter) + step + FILTERS.length) % FILTERS.length;
    selectFilter(FILTERS[next]);
    filterRefs.current[next]?.focus();
  }

  return (
    <section ref={rootRef} aria-label="Project archive" className="scroll-mt-[72px] bg-bg-alt">
      {/* ============ STICKY FILTER RAIL ============ */}
      <motion.div
        layoutRoot
        className="sticky top-[64px] sm:top-[68px] z-30 border-b border-primary/10 bg-bg/92 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 py-3">
          <motion.div
            layoutScroll
            role="toolbar"
            aria-label="Filter projects by category"
            onKeyDown={handleFilterKeys}
            className="-mx-5 flex min-w-0 gap-2 overflow-x-auto px-5 py-1 no-scrollbar sm:mx-0 sm:px-1"
          >
            {FILTERS.map((value, index) => {
              const selected = value === filter;
              return (
                <button
                  key={value}
                  ref={(el) => {
                    filterRefs.current[index] = el;
                  }}
                  type="button"
                  aria-pressed={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectFilter(value)}
                  className={`relative min-h-11 shrink-0 rounded-full border px-4 font-mono text-xs uppercase tracking-[0.1em] transition-colors ${
                    selected
                      ? "border-transparent text-white"
                      : "border-primary/15 bg-surface text-muted hover:border-accent/45 hover:text-primary"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute -inset-px rounded-full bg-primary"
                      transition={SPRING}
                    />
                  )}
                  <span className="relative whitespace-nowrap">
                    {value} ({count(value)})
                  </span>
                </button>
              );
            })}
          </motion.div>

          {/* ============ VIEW SWITCHER (DESKTOP) ============ */}
          <div
            role="group"
            aria-label="Choose layout"
            className="hidden shrink-0 gap-1 rounded-full border border-primary/12 bg-surface p-1 lg:flex"
          >
            {(
              [
                { id: "grid", label: "Editorial Grid", Icon: LayoutGrid },
                { id: "index", label: "Compact Index", Icon: List },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-label={label}
                title={label}
                aria-pressed={view === id}
                onClick={() => setView(id)}
                className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
                  view === id
                    ? "bg-accent-ink text-white"
                    : "text-muted hover:bg-accent-soft hover:text-primary"
                }`}
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <p aria-live="polite" className="sr-only">
        Showing {visible.length} projects
      </p>

      {/* ============ RESULTS ============ */}
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-10 md:py-16">
        <ul
          className={
            view === "grid"
              ? "relative grid gap-6 sm:gap-8 md:grid-cols-2"
              : "relative divide-y divide-primary/10 overflow-hidden rounded-2xl border border-primary/12 bg-surface"
          }
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, position) => (
              <motion.li
                key={`${view}-${project.slug}`}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: SWISS_EASE }}
                className="min-w-0"
              >
                {view === "grid" ? (
                  <ProjectCard project={project} position={position} />
                ) : (
                  <IndexRow project={project} />
                )}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}