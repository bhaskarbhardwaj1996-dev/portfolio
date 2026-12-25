"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import type { ProofAudit } from "@/data/projects";

const SWISS_EASE = [0.16, 1, 0.3, 1] as const;

export default function ProofViewer({
  audits,
  source,
}: {
  audits: ProofAudit[];
  source?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const active = audits[activeIndex];

  if (!active) return null;

  function handleTabKeys(e: React.KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : -1;
    const next = (activeIndex + step + audits.length) % audits.length;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-[#059669]/25 bg-surface shadow-[0_30px_70px_-45px_rgba(5,150,105,0.55)]">
      {/* Segmented toggle */}
      <div className="border-b border-primary/10 bg-[#059669]/[0.05] p-3 sm:p-4">
        <div
          role="tablist"
          aria-label="PageSpeed audit device"
          onKeyDown={handleTabKeys}
          className="grid grid-cols-2 gap-1 rounded-full border border-primary/10 bg-bg p-1 sm:inline-grid"
        >
          {audits.map((audit, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={audit.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${audit.id}`}
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={`relative min-h-11 rounded-full px-4 font-mono text-xs uppercase tracking-[0.1em] transition-colors sm:px-6 ${
                  selected ? "text-white" : "text-primary/70 hover:text-primary"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId={`${id}-pill`}
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">
                  {audit.label} · {audit.score}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active.id}`}
      >
        {/* Metric readout */}
        <dl className="grid grid-cols-6 gap-px bg-primary/10 sm:grid-cols-5">
          {active.readout.map((metric, index) => (
            <div
              key={metric.label}
              className={`flex min-w-0 flex-col-reverse bg-[#ECFDF5] px-3 py-3 sm:col-span-1 sm:px-4 ${
                index < 3 ? "col-span-2" : "col-span-3"
              }`}
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-primary/65">
                {metric.label}
              </dt>
              <motion.dd
                key={`${active.id}-${metric.value}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.04, ease: SWISS_EASE }}
                className="font-mono text-lg font-bold text-[#047857] sm:text-xl"
              >
                {metric.value}
              </motion.dd>
            </div>
          ))}
        </dl>

        {/* Preview */}
        <div className="p-3 sm:p-4">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Inspect report: ${active.label} audit`}
            className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-primary/10 bg-bg sm:aspect-[16/11]"
          >
            <motion.span
              key={active.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, ease: SWISS_EASE }}
              className="block"
            >
              <Image
                src={active.src}
                alt={active.alt}
                width={1200}
                height={1600}
                sizes="(min-width: 1152px) 780px, (min-width: 1024px) 70vw, calc(100vw - 72px)"
                className="h-auto w-full"
              />
            </motion.span>
            <span className="absolute bottom-3 right-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white transition duration-300 group-hover:bg-accent-ink motion-safe:group-hover:-translate-y-0.5">
              <Maximize2 className="h-3.5 w-3.5" />
              Inspect report
            </span>
          </button>
          {source && (
            <p className="mt-3 flex items-start gap-2 font-mono text-[11px] leading-relaxed text-primary/65">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#10B981]" />
              {source}
            </p>
          )}
        </div>
      </div>

      <AnimatePresence onExitComplete={() => triggerRef.current?.focus()}>
        {open && <Lightbox audit={active} onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}

/** Native modal dialog: focus trapping, inert background and top layer come free. */
function Lightbox({
  audit,
  onClose,
}: {
  audit: ProofAudit;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [actualSize, setActualSize] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, []);

  const control =
    "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-white/20 px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-white transition-colors hover:border-accent";

  return (
    <dialog
      ref={dialogRef}
      aria-label={audit.alt}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClose}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-transparent"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="flex h-full flex-col bg-[#0A0A0A]/90 p-3 backdrop-blur-md sm:p-6"
      >
        <div className="flex shrink-0 items-center justify-between gap-3 pb-3">
          <p className="min-w-0 truncate font-mono text-xs uppercase tracking-[0.14em] text-white/80">
            {audit.label} audit · {audit.score}
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => setActualSize((value) => !value)}
              className={control}
            >
              {actualSize ? (
                <ZoomOut className="h-4 w-4" />
              ) : (
                <ZoomIn className="h-4 w-4" />
              )}
              {actualSize ? "Fit" : "Zoom"}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close report"
              className={control}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.45, ease: SWISS_EASE }}
          tabIndex={0}
          className="min-h-0 flex-1 overflow-auto overscroll-contain rounded-2xl bg-surface"
        >
          {/* unoptimized: serve the original file so small text stays readable */}
          <Image
            src={audit.src}
            alt={audit.alt}
            width={1200}
            height={1600}
            unoptimized
            className={
              actualSize
                ? "h-auto w-auto max-w-none"
                : "mx-auto h-auto w-full max-w-5xl"
            }
          />
        </motion.div>
      </motion.div>
    </dialog>
  );
}