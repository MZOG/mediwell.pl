import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-forest">
      <span className="h-px w-6 bg-coral" aria-hidden />
      {children}
    </p>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
}) {
  const styles =
    variant === "primary"
      ? "bg-forest text-paper hover:bg-forest-deep"
      : "border border-ink/15 text-ink hover:border-ink/40 hover:bg-white/50";
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[0.9375rem] font-semibold transition-colors ${styles}`}
    >
      {children}
      <ArrowUpRight
        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden
      />
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-line pt-16 pb-14 sm:pt-24 sm:pb-20">
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display mt-5 max-w-4xl text-[2.5rem] leading-[1.05] sm:text-6xl">
          {title}
        </h1>
        {lead && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {lead}
          </p>
        )}
        {children}
      </Container>
    </section>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <rect width="32" height="32" rx="9" fill="var(--color-forest)" />
        <rect x="13" y="7" width="6" height="18" rx="3" fill="var(--color-paper)" />
        <rect x="7" y="13" width="18" height="6" rx="3" fill="var(--color-paper)" />
        <circle cx="24.5" cy="7.5" r="3" fill="var(--color-coral)" />
      </svg>
      <span className="font-display text-[1.375rem] font-medium tracking-tight">
        mediwell
      </span>
    </span>
  );
}
