import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircleQuestion, ScrollText } from "lucide-react";
import { Container, Eyebrow, PageHero } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { getIndustry, industries } from "@/lib/industries";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata(
  props: PageProps<"/branze/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return {
    title: `Strony internetowe ${industry.forWho}`,
    description: industry.lead,
  };
}

export default async function IndustryPage(props: PageProps<"/branze/[slug]">) {
  const { slug } = await props.params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const others = industries.filter((i) => i.slug !== slug);

  return (
    <>
      <PageHero
        eyebrow={`Branże · ${industry.name}`}
        title={<>Strony internetowe {industry.forWho}</>}
        lead={industry.lead}
      />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>Pytania pacjentów</Eyebrow>
            <h2 className="font-display mt-5 text-3xl leading-9 sm:text-4xl">
              Strona odpowiada, zanim pacjent zadzwoni
            </h2>
            <ul className="mt-8 space-y-3">
              {industry.patientQuestions.map((q) => (
                <li
                  key={q}
                  className="flex gap-3 rounded-2xl bg-mint-soft p-4 text-forest-deep"
                >
                  <MessageCircleQuestion
                    className="mt-0.5 size-5 shrink-0"
                    strokeWidth={1.7}
                  />
                  <span className="font-medium">„{q}”</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Eyebrow>W standardzie</Eyebrow>
            <div className="mt-6 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
              {industry.features.map((f) => (
                <div key={f.title} className="bg-paper p-6">
                  <Check className="size-5 text-coral" strokeWidth={2.2} />
                  <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {f.text}
                  </p>
                </div>
              ))}
            </div>
            {industry.note && (
              <p className="mt-5 flex gap-3 rounded-2xl border border-forest/20 p-4 text-[0.9375rem] text-forest-deep">
                <ScrollText
                  className="mt-0.5 size-5 shrink-0"
                  strokeWidth={1.7}
                />
                {industry.note}
              </p>
            )}
          </div>
        </Container>
      </section>

      <CtaBand title={`Porozmawiajmy o stronie ${industry.forWho}`} />

      <section className="pb-24">
        <Container>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">
            Inne branże
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/branze/${o.slug}`}
                className="rounded-full border border-line px-4 py-2 text-[0.9375rem] font-medium hover:border-forest hover:text-forest"
              >
                {o.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
