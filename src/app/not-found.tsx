import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Bhaskar Bhardwaj" },
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/", label: "Home", note: "Overview and experience" },
  { href: "/#work", label: "Case studies", note: "How the work was built" },
  { href: "/projects", label: "All projects", note: "The full archive" },
];

export default function NotFound() {
  return (
    <main className="relative min-h-[80svh] bg-bg bg-swiss-grid pt-[72px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_10%,rgba(235,58,20,0.12),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-6 py-16 md:py-24">
        <p className="animate-hero-1 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent-ink">
          // Error 404
        </p>
        <h1 className="animate-hero-slide mt-4 text-[clamp(2.5rem,8vw,4.5rem)] font-black leading-[1.02] tracking-[-0.04em] text-primary">
          This page doesn’t exist<span className="text-accent">.</span>
        </h1>
        <p className="animate-hero-slide mt-5 text-[15px] sm:text-base leading-relaxed text-muted">
          The link may be old or mistyped. Jump back in below.
        </p>
        <ul className="animate-hero-4 mt-10 divide-y divide-primary/10 overflow-hidden rounded-2xl border border-primary/12 bg-surface">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group flex min-h-16 items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-accent-soft/70"
              >
                <span className="min-w-0">
                  <span className="block font-bold text-primary group-hover:text-accent-ink">
                    {link.label}
                  </span>
                  <span className="block text-sm text-muted">{link.note}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}