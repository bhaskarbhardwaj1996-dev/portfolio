import Link from "next/link";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary/45">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-primary/75">
              <li>
                <Link href="/#work" className="hover:text-accent transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/#capabilities" className="hover:text-accent transition-colors">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-accent transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-accent transition-colors">
                  All Projects
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary/45">
              Profiles
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-primary/75">
              <li>
                <a
                  href="https://github.com/bhaskarbhardwaj1996-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/bhaskar-bhardwaj-/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="/resume/Bhaskar-Bhardwaj-Resume.pdf"
                  download="Bhaskar-Bhardwaj-Resume.pdf"
                  className="hover:text-accent transition-colors"
                >
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary/45">
              Direct Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-primary/75">
              <li>
                <a
                  href="mailto:bhaskarbhardwaj1996@gmail.com"
                  className="hover:text-accent transition-colors break-all"
                >
                  bhaskarbhardwaj1996@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+917976620384" className="hover:text-accent transition-colors">
                  +91 79766 20384
                </a>
              </li>
              <li className="text-primary/50 text-xs font-mono">
                IST (UTC+5:30) · US/EU Overlap
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between items-start md:items-end">
            <a
              href="#top"
              className="inline-flex items-center gap-2 rounded-full border border-primary/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-primary/70 hover:border-accent hover:text-accent transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-primary/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-primary/45">
          <span>© {new Date().getFullYear()} Bhaskar Bhardwaj. Built with Next.js &amp; Tailwind CSS.</span>
          <span>WordPress &amp; Web Platform Engineer</span>
        </div>
      </div>
    </footer>
  );
}