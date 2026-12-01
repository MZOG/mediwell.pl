import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { Container, Eyebrow, PageHero } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { processFaq, processSteps } from "@/lib/process";

export const metadata: Metadata = {
  title: "Proces",
  description:
    "Jak powstaje strona gabinetu: od bezpłatnej rozmowy, przez treści i projekt, po wdrożenie i opiekę. Zwykle 4–6 tygodni.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Proces"
        title="Sześć kroków, zero zgadywania"
        lead="Wiesz, co dzieje się na każdym etapie, ile trwa i co dostajesz. Twój czas angażujemy tylko tam, gdzie jest naprawdę potrzebny."
      />

      <section className="py-16 sm:py-24">
        <Container>
          <ol className="relative">
            {processSteps.map((s, i) => (
              <li
                key={s.title}
                className="grid gap-6 border-b border-line py-10 first:pt-0 last:border-0 md:grid-cols-[8rem_1fr_16rem]"
              >
                <div className="flex items-baseline gap-3 md:block">
                  <span className="font-display text-5xl text-forest">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm font-medium text-ink-soft md:mt-2">
                    {s.time}
                  </p>
                </div>
                <div>
                  <h2 className="font-display text-3xl leading-tight">
                    {s.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink-soft">
                    {s.text}
                  </p>
                </div>
                <ul className="space-y-2 self-start rounded-2xl bg-mint-soft p-5">
                  <li className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                    Dostajesz
                  </li>
                  {s.deliverables.map((d) => (
                    <li key={d} className="text-[0.9375rem] font-medium text-forest-deep">
                      {d}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-paper-deep/50 py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow>Pytania</Eyebrow>
            <h2 className="font-display mt-5 text-4xl leading-[1.1]">
              Najczęściej pytacie
            </h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {processFaq.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-5 shrink-0 text-forest transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
