import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "light" | "dark-outline";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  ariaLabel?: string;
}

type WaveButtonProps =
  | (BaseProps & {
      href: string;
      external?: boolean;
      download?: string;
      onClick?: never;
      type?: never;
    })
  | (BaseProps & {
      href?: never;
      external?: never;
      download?: never;
      onClick?: () => void;
      type?: "button" | "submit";
    });

const VARIANT_CLASSES: Record<Variant, { base: string; fill: string }> = {
  primary: {
    base: "bg-primary text-white border border-primary hover:border-accent shadow-[0_10px_28px_-14px_rgba(12,12,14,0.55)]",
    fill: "bg-accent",
  },
  outline: {
    base: "bg-surface text-primary border border-primary/20 hover:text-white hover:border-primary",
    fill: "bg-primary",
  },
  light: {
    base: "bg-white text-primary border border-white hover:text-white hover:border-accent",
    fill: "bg-accent",
  },
  "dark-outline": {
    base: "bg-white/[0.04] text-white border border-white/25 hover:border-accent hover:text-white",
    fill: "bg-accent",
  },
};

export default function WaveButton({
  children,
  variant = "primary",
  className = "",
  ariaLabel,
  ...rest
}: WaveButtonProps) {
  const styles = VARIANT_CLASSES[variant];
  const sharedClass = `wave-btn group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] motion-safe:hover:-translate-y-0.5 ${styles.base} ${className}`;

  const content = (
    <>
      <span aria-hidden="true" className={`wave-btn__fill ${styles.fill}`} />
      <span className="cta-roll relative z-10">
        <span className="cta-roll__track">{children}</span>
        <span aria-hidden="true" className="cta-roll__clone">
          {children}
        </span>
      </span>
    </>
  );

  if ("href" in rest && rest.href) {
    const isNativeAnchor =
      rest.external ||
      Boolean(rest.download) ||
      rest.href.startsWith("mailto:") ||
      rest.href.startsWith("tel:") ||
      rest.href.startsWith("#");

    if (isNativeAnchor) {
      return (
        <a
          href={rest.href}
          target={rest.external ? "_blank" : undefined}
          rel={rest.external ? "noopener noreferrer" : undefined}
          download={rest.download}
          aria-label={ariaLabel}
          className={sharedClass}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={rest.href} aria-label={ariaLabel} className={sharedClass}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      onClick={rest.onClick}
      aria-label={ariaLabel}
      className={sharedClass}
    >
      {content}
    </button>
  );
}