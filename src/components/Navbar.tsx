"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";

const NAV_LINKS = [
  { label: "Case Studies", href: "/#work" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Experience", href: "/#experience" },
  { label: "All Projects", href: "/projects" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-bg/90 backdrop-blur-md border-b border-primary/10 py-3.5"
          : "bg-bg/70 backdrop-blur-sm border-b border-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary hover:text-accent transition-colors"
        >
          Bhaskar Bhardwaj
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const isActive = item.href === "/projects" && pathname === "/projects";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-mono uppercase tracking-[0.14em] transition-colors ${
                  isActive ? "text-accent font-semibold" : "text-primary/70 hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/bhaskarbhardwaj1996-dev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-full border border-primary/15 bg-surface flex items-center justify-center text-primary/75 hover:border-primary hover:text-primary transition-colors"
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
            className="w-9 h-9 rounded-full border border-primary/15 bg-surface flex items-center justify-center text-primary/75 hover:border-primary hover:text-primary transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <Link
            href="/#contact"
            className="ml-1 inline-flex items-center rounded-full bg-primary px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white hover:bg-accent transition-colors"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden w-10 h-10 rounded-full border border-primary/15 bg-surface flex items-center justify-center text-primary"
        >
          {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bottom-0 bg-primary text-white px-6 py-10 flex flex-col justify-between overflow-y-auto">
          <nav className="flex flex-col gap-5" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-sans text-3xl font-bold tracking-tight text-white hover:text-accent transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setOpen(false)}
              className="font-sans text-3xl font-bold tracking-tight text-accent"
            >
              Contact
            </Link>
          </nav>

          <div className="pt-8 border-t border-white/15 space-y-4">
            <a
              href="/resume/Bhaskar-Bhardwaj-Resume.pdf"
              download="Bhaskar-Bhardwaj-Resume.pdf"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white/80 hover:text-white"
            >
              <Download className="w-3.5 h-3.5" />
              Download Resume (PDF)
            </a>
            <div className="flex items-center gap-5 font-mono text-xs uppercase tracking-[0.14em] text-white/60">
              <a
                href="https://github.com/bhaskarbhardwaj1996-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/bhaskar-bhardwaj-/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
              <a href="mailto:bhaskarbhardwaj1996@gmail.com" className="hover:text-white">
                Email
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}