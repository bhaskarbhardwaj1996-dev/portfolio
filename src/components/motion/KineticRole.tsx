"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const SPECIALTIES = [
  "Custom Web & CMS Architecture",
  "High-Speed E-Commerce Systems",
  "Core Web Vitals & API Integrations",
];

const SWISS_EASE = [0.16, 1, 0.3, 1] as const;

export default function KineticRole() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % SPECIALTIES.length);
    }, 3200);
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
        Focus //
      </span>
      <div className="relative h-7 sm:h-8 overflow-hidden flex items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={SPECIALTIES[index]}
            initial={reduceMotion ? false : { y: "100%", opacity: 0, filter: "blur(4px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={reduceMotion ? undefined : { y: "-100%", opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.45, ease: SWISS_EASE }}
            className="inline-block font-mono text-sm sm:text-base font-semibold tracking-tight text-accent-ink border-b-2 border-accent/35 pb-0.5"
          >
            {SPECIALTIES[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}