"use client";

import { useEffect, useState } from "react";

export default function LiveTimeBadge() {
  const [timeStr, setTimeStr] = useState<string | null>(null);

  useEffect(() => {
    const formatIST = () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());

    setTimeStr(formatIST());
    const id = setInterval(() => setTimeStr(formatIST()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 shadow-[0_1px_2px_rgba(12,12,14,0.04)] sm:px-4">
      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>

      {/* Compact single-line copy on mobile (< sm) */}
      <span className="sm:hidden whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-primary">
        Available · US/EU Remote Overlap
      </span>

      {/* Full copy + live IST clock on sm+ */}
      <span className="hidden sm:inline whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.13em] text-primary">
        Available for Remote Roles · US / EU Overlap
      </span>

      {timeStr && (
        <>
          <span className="hidden sm:inline text-primary/25">|</span>
          <span className="hidden sm:inline whitespace-nowrap font-mono text-xs font-medium tabular-nums text-accent-ink min-w-[92px]">
            IST {timeStr}
          </span>
        </>
      )}
    </div>
  );
}