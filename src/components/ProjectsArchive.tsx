"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from "lucide-react";
import type { Project, ProjectCategory } from "@/data/projects";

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
  const { outcomeType, audits } = project.caseStudy;
  const verified = outcomeType === "verified";
  const score = audits?.find((audit) => audit.id === "mobile")?.score;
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
      className={`inline-flex shrink-0 items-center rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
        badge.verified
          ? "border-[#059669]/30 bg-[#ECFDF5] text-[#047857]"
          : "border-accent/25 bg-accent/[0.06] text-accent-ink"
      }`}
    >
      {badge.text}
    </span>
  );
}

function Actions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.featured && project.caseStudy && (
        <Link
          href={`/work/${project.slug}`}
          aria-label={`Read Case Study: ${project.name}`}
          className="group/read inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-accent-ink"
        >
          Read Case Study
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 motion-safe:group-hover/read:translate-x-1" />
        </Link>
      )}
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Live Site: ${project.name} (opens in a new tab)`}
        className="group/live inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/20 px-5 font-mono text-[11px] uppercase tracking-[0.12em] text-primary transition-colors hover:border-accent hover:text-accent-ink"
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
    <article className="group flex h-full min-w-0 flex-col overflow-hidden border-y border-primary/10 bg-surface transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-accent/45 hover:shadow-[0_30px_60px_-40px_rgba(17,17,17,0.45)] motion-safe:hover:-translate-y-1 sm:rounded-2xl sm:border-x">
      {/* Browser bar */}
      <div className="flex items-center gap-3 border-b border-primary/10 bg-bg/70 px-4 py-2.5">
        <span aria-hidden="true" className="flex shrink-0 gap-1.5">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="h-2 w-2 rounded-full bg-primary/15" />
          <span className="h-2 w-2 rounded-full bg-primary/15" />
        </span>
        <span className="min-w-0 truncate font-mono text-[11px] text-primary/70">
          {getDomain(project.url)}
        </span>
      </div>

      {/* Duplicate of the text actions below, so hidden from keyboard and screen readers */}
      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[16/10] overflow-hidden bg-bg"
      >
        <Image
          src={project.img}
          alt=""
          fill
          loading={position < 2 ? "eager" : "lazy"}
          fetchPriority={position === 0 ? "high" : "auto"}
          sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-ink">
            {project.category}
            <span className="text-primary/65"> · {project.role}</span>
          </p>
          <Badge project={project} />
        </div>
        <h2 className="mt-3 text-2xl font-black tracking-[-0.03em]">
          {project.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-primary/70">
          {project.summary}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-primary/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-primary/70"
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
    <div className="grid grid-cols-12 items-center gap-4 px-5 py-4 transition-colors hover:bg-accent/[0.06]">
      <div className="col-span-3 min-w-0">
        <h2 className="text-base font-bold tracking-tight">{project.name}</h2>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-accent-ink">
          {project.category}
        </p>
      </div>
      <p className="col-span-2 min-w-0 font-mono text-[11px] leading-relaxed text-primary/70">
        {project.stack.join(" · ")}
      </p>
      <p className="col-span-2 min-w-0 text-sm text-primary/70">
        {project.role}
      </p>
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

  // Compact Index is desktop only. Fall back to cards if the window narrows.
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
    // If the user has scrolled into the list, bring its start back into view.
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
    <section ref={rootRef} aria-label="Project archive" className="scroll-mt-20">
      {/* ============ STICKY FILTER RAIL ============ */}
      <motion.div
        layoutRoot
        className="sticky top-20 z-30 border-b border-primary/10 bg-bg/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <motion.div
            layoutScroll
            role="toolbar"
            aria-label="Filter projects by category"
            onKeyDown={handleFilterKeys}
            className="-mx-6 flex min-w-0 gap-2 overflow-x-auto px-6 py-1 [scrollbar-width:none] sm:mx-0 sm:px-1"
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
                  className={`relative min-h-11 shrink-0 rounded-full border px-4 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                    selected
                      ? "border-transparent text-white"
                      : "border-primary/15 bg-surface text-primary/75 hover:border-accent/45"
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
            className="hidden shrink-0 gap-1 rounded-full border border-primary/10 bg-surface p-1 lg:flex"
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
                    : "text-primary/70 hover:bg-accent/[0.06]"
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
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
        <ul
          className={
            view === "grid"
              ? "relative grid gap-8 md:grid-cols-2"
              : "relative divide-y divide-primary/10 rounded-2xl border border-primary/10 bg-surface"
          }
        >
          {/* initial={false}: server HTML renders fully visible, protecting LCP */}
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, position) => (
              <motion.li
                key={`${view}-${project.slug}`}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: SWISS_EASE }}
                className={view === "grid" ? "-mx-6 min-w-0 sm:mx-0" : "min-w-0"}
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