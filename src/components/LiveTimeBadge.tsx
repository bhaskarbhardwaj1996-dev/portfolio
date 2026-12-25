"use client";

import { useEffect, useState } from "react";

export default function LiveTimeBadge() {
  const [timeStr, setTimeStr] = useState<string | null>(null);

  useEffect(() => {
    const formatIST = () => {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
    };

    setTimeStr(formatIST());
    const id = setInterval(() => setTimeStr(formatIST()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-primary/15 bg-surface px-4 py-1.5 shadow-[0_1px_2px_rgba(17,17,17,0.04)]">
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary/80">
        Available for Remote Roles · US / EU Overlap
      </span>
      {timeStr && (
        <>
          <span className="hidden sm:inline text-primary/20">|</span>
          <span className="hidden sm:inline font-mono text-[11px] tabular-nums text-primary/55">
            IST {timeStr}
          </span>
        </>
      )}
    </div>
  );
}