import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { IndustryCard } from "@/components/industry-card";
import { CtaBand } from "@/components/cta-band";
import { industries } from "@/lib/industries";

export const metadata: Metadata = {
  title: "Branże",
  description:
    "Strony internetowe dla stomatologów, psychologów, fizjoterapeutów, lekarzy, klinik medycyny estetycznej, dietetyków, weterynarzy i przychodni.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Branże"
        title="Strona szyta na miarę Twojej specjalizacji"
        lead="Każda branża medyczna ma innych pacjentów, inne pytania i inne przepisy. Wybierz swoją i zobacz, co przygotowujemy w standardzie."
      />
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => (
              <IndustryCard key={i.slug} industry={i} />
            ))}
            <div className="flex flex-col justify-center rounded-[var(--radius-card)] border border-dashed border-ink/20 p-6">
              <p className="font-display text-[1.375rem] leading-tight">
                Nie ma Twojej branży?
              </p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                Logopedzi, laboratoria, apteki, optometryści - pracujemy z
                całą branżą zdrowia.{" "}
                <Link href="/kontakt" className="font-semibold text-forest underline underline-offset-4">
                  Napisz do nas
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
