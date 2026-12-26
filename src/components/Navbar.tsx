"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Download, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Case Studies", href: "/#work" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Experience", href: "/#experience" },
  { label: "All Projects", href: "/projects" },
];

function BrandMark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <rect width="32" height="32" rx="8" fill="#0C0C0E" />
        <path
          d="M6.5 9H10.5C12.3 9 13.7 10.2 13.7 12C13.7 13.8 12.3 15 10.5 15H6.5V9ZM6.5 15H11C13 15 14.5 16.4 14.5 18.5C14.5 20.6 13 22 11 22H6.5V15Z"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M17.8 9H21.8C23.6 9 25 10.2 25 12C25 13.8 23.6 15 21.8 15H17.8V9ZM17.8 15H22.3C24.3 15 25.8 16.4 25.8 18.5C25.8 20.6 24.3 22 22.3 22H17.8V15Z"
          stroke="#EB3A14"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-sans text-sm sm:text-[15px] font-extrabold tracking-[-0.02em] text-primary">
        <span className="sm:hidden">
          Bhaskar<span className="text-accent">.</span>
        </span>
        <span className="hidden sm:inline">
          Bhaskar Bhardwaj<span className="text-accent">.</span>
        </span>
      </span>
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-bg/92 backdrop-blur-md border-b border-primary/10 py-3 shadow-[0_6px_24px_-16px_rgba(12,12,14,0.18)]"
            : "bg-bg/80 backdrop-blur-sm border-b border-primary/[0.06] py-4"
        }`}
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Bhaskar Bhardwaj Home"
            className="group shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-lg"
          >
            <BrandMark />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const isActive = item.href === "/projects" && pathname === "/projects";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "text-accent-ink font-semibold"
                      : "text-muted hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href="https://github.com/bhaskarbhardwaj1996-dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full border border-primary/15 bg-surface flex items-center justify-center text-primary/80 hover:border-primary hover:text-primary transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/bhaskar-bhardwaj-/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-full border border-primary/15 bg-surface flex items-center justify-center text-primary/80 hover:border-primary hover:text-primary transition-colors"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <Link
              href="/#contact"
              className="wave-btn group ml-1 inline-flex min-h-10 items-center rounded-full bg-primary border border-primary px-5 py-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-white hover:border-accent"
            >
              <span aria-hidden="true" className="wave-btn__fill bg-accent" />
              <span className="cta-roll relative z-10">
                <span className="cta-roll__track">Contact</span>
                <span aria-hidden="true" className="cta-roll__clone">
                  Contact
                </span>
              </span>
            </Link>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            className="md:hidden h-11 w-11 rounded-full border border-primary/15 bg-surface flex items-center justify-center text-primary active:scale-95 transition-transform"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer — SIBLING outside <header> so backdrop-blur NEVER clips it */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden fixed inset-0 z-[60] flex flex-col bg-dark bg-dark-grid text-white overflow-y-auto"
          >
            {/* Top Bar inside Drawer */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-white/70">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="h-11 w-11 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white hover:border-accent"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Links */}
            <nav className="flex-1 flex flex-col justify-center px-6 py-8 gap-2">
              {NAV_LINKS.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between py-3.5 border-b border-white/10"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-accent">0{i + 1}</span>
                    <span className="font-sans text-3xl font-black tracking-[-0.03em] text-white group-hover:text-accent transition-colors">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-accent transition-colors" />
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between py-3.5"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-accent">05</span>
                  <span className="font-sans text-3xl font-black tracking-[-0.03em] text-accent">
                    Contact
                  </span>
                </span>
                <ArrowUpRight className="w-5 h-5 text-accent" />
              </Link>
            </nav>

            {/* Drawer Footer */}
            <div className="px-6 py-6 border-t border-white/10 bg-white/[0.03] space-y-4">
              <a
                href="/resume/Bhaskar-Bhardwaj-Resume.pdf"
                download="Bhaskar-Bhardwaj-Resume.pdf"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-primary font-mono text-xs font-semibold uppercase tracking-[0.14em]"
              >
                <Download className="w-4 h-4" />
                Download Resume (PDF)
              </a>
              <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.14em] text-white/75 pt-1">
                <a
                  href="https://github.com/bhaskarbhardwaj1996-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 hover:text-accent"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/bhaskar-bhardwaj-/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 hover:text-accent"
                >
                  LinkedIn
                </a>
                <a
                  href="mailto:bhaskarbhardwaj1996@gmail.com"
                  className="py-2 hover:text-accent"
                >
                  Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}