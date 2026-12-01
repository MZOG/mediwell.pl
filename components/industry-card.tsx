import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Industry } from "@/lib/industries";

export function IndustryCard({ industry }: { industry: Industry }) {
  const Icon = industry.icon;
  return (
    <Link
      href={`/branze/${industry.slug}`}
      className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white/60 p-6 transition-all hover:-translate-y-0.5 hover:border-forest/40 hover:bg-white"
    >
      <div className="flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-xl bg-mint text-forest transition-colors group-hover:bg-forest group-hover:text-paper">
          <Icon className="size-6" strokeWidth={1.6} />
        </span>
        <ArrowUpRight className="size-5 text-ink/30 transition-colors group-hover:text-forest" />
      </div>
      <h3 className="font-display mt-6 text-[1.375rem] leading-tight">
        {industry.name}
      </h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
        {industry.short}
      </p>
    </Link>
  );
}
