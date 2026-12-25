"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";

const EMAIL = "bhaskarbhardwaj1996@gmail.com";

export default function CopyEmailButton({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const input = document.createElement("input");
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2600);
  }

  const buttonTheme =
    variant === "light"
      ? "bg-white text-primary border border-white hover:text-white hover:border-accent"
      : "bg-surface text-primary border border-primary/20 hover:text-white hover:border-primary";

  const fillTheme = variant === "light" ? "bg-accent" : "bg-primary";

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy email address ${EMAIL}`}
        className={`wave-btn group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] motion-safe:hover:-translate-y-0.5 ${buttonTheme} ${className}`}
      >
        <span aria-hidden="true" className={`wave-btn__fill ${fillTheme}`} />
        <span className="relative z-10 inline-flex items-center gap-2">
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[#10B981] group-hover:text-white" />
              Email Copied
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy Email
            </>
          )}
        </span>
      </button>

      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 max-w-[calc(100vw-2rem)] rounded-full border border-white/15 bg-[#0B0C10] px-5 py-3 text-white shadow-2xl"
          >
            <div className="flex items-center gap-2.5 font-mono text-xs">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#10B981]/20 text-[#10B981]">
                <Check className="h-3 w-3" />
              </span>
              <span className="truncate">Copied {EMAIL}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}