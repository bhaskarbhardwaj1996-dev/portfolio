import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-dark bg-dark-grid text-white border-t border-white/10">
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-accent/70 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="32" height="32" rx="8" fill="#181920" stroke="rgba(255,255,255,0.14)" />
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
              <span className="font-sans text-base font-extrabold tracking-tight text-white">
                Bhaskar Bhardwaj<span className="text-accent">.</span>
              </span>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              WordPress &amp; Web Platform Engineer building custom PHP architectures,
              Shopify storefronts, and fast Core Web Vitals experiences for remote teams.
            </p>

            <a
              href="mailto:bhaskarbhardwaj1996@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white hover:border-accent hover:text-accent transition-colors"
            >
              <Mail className="h-4 w-4 text-accent shrink-0" />
              <span className="whitespace-nowrap">bhaskarbhardwaj1996@gmail.com</span>
            </a>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Navigation
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <Link href="/#work" className="hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/#capabilities" className="hover:text-white transition-colors">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-white transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  All Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Profiles */}
          <div className="lg:col-span-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Profiles
            </p>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <a
                  href="https://github.com/bhaskarbhardwaj1996-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5 text-white/45" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/bhaskar-bhardwaj-/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5 text-white/45" />
                </a>
              </li>
              <li>
                <a
                  href="/resume/Bhaskar-Bhardwaj-Resume.pdf"
                  download="Bhaskar-Bhardwaj-Resume.pdf"
                  className="hover:text-white transition-colors"
                >
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* Availability & Back to Top */}
          <div className="lg:col-span-3 flex flex-col justify-between items-start lg:items-end gap-6">
            <div className="lg:text-right">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
                Location &amp; Overlap
              </p>
              <p className="mt-3 text-sm text-white/75">India · IST (UTC+5:30)</p>
              <p className="mt-1 text-sm text-white/60">4+ hrs EU &amp; US Eastern overlap</p>
              <a
                href="tel:+917976620384"
                className="mt-2 inline-block text-sm text-white/75 hover:text-white transition-colors"
              >
                +91 79766 20384
              </a>
            </div>

            <a
              href="#top"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-white/85 hover:border-accent hover:text-accent transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-white/60">
          <span>© {new Date().getFullYear()} Bhaskar Bhardwaj. All rights reserved.</span>
          <span>WordPress &amp; Web Platform Engineer · bhaskardev.com</span>
        </div>
      </div>
    </footer>
  );
}