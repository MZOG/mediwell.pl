import Link from "next/link";
import {
  Accessibility,
  CalendarCheck,
  MapPinned,
  ScrollText,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";
import { HeroMock } from "@/components/hero-mock";
import { IndustryCard } from "@/components/industry-card";
import { PostCard } from "@/components/post-card";
import { CtaBand } from "@/components/cta-band";
import { industries } from "@/lib/industries";
import { processSteps } from "@/lib/process";
import { getAllPosts } from "@/lib/blog";

const included = [
  { icon: Smartphone, label: "Projekt pod telefon" },
  { icon: CalendarCheck, label: "Rezerwacje online" },
  { icon: MapPinned, label: "Lokalne SEO" },
  { icon: ScrollText, label: "Zgodność z przepisami" },
  { icon: ShieldCheck, label: "Formularze zgodne z RODO" },
  { icon: Accessibility, label: "Dostępność WCAG" },
];

const principles = [
  {
    title: "Odpowiedzi zamiast sloganów",
    text: "Pacjent przychodzi z pytaniem: ile to kosztuje, gdzie to jest, kiedy jest termin. Projektujemy stronę wokół tych pytań, nie wokół haseł.",
  },
  {
    title: "Umówienie w trzech krokach",
    text: "Telefon, kalendarz albo formularz - zawsze pod ręką, zwłaszcza na smartfonie, z którego przychodzi większość pacjentów.",
  },
  {
    title: "Widoczność tam, gdzie szukają",
    text: "Struktura podstron, lokalne frazy i spójna wizytówka Google. Strona ma przyprowadzać pacjentów, a nie tylko ładnie wyglądać.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="overflow-hidden pt-14 pb-24 sm:pt-20 sm:pb-32">
        <Container className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div>
            <Eyebrow>Strony internetowe dla branży medycznej</Eyebrow>
            <h1 className="font-display mt-6 text-[2.75rem] leading-[1.02] sm:text-[4.25rem]">
              Strony, które pacjent rozumie{" "}
              <em className="text-forest italic">od pierwszego</em> spojrzenia.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
              Projektujemy strony dla gabinetów, klinik i specjalistów
              medycznych. Rzetelne jak dobra karta informacyjna, szybkie na
              telefonie i widoczne w Google - tak, żeby nowi pacjenci sami się
              umawiali.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/kontakt">Umów bezpłatną rozmowę</ButtonLink>
              <ButtonLink href="/branze" variant="ghost">
                Zobacz branże
              </ButtonLink>
            </div>
          </div>
          <div className="lg:pl-6">
            <HeroMock />
          </div>
        </Container>
      </section>

      {/* CO DOSTAJESZ */}
      <section className="border-y border-line bg-paper-deep/50">
        <Container className="grid grid-cols-2 gap-x-6 gap-y-5 py-8 sm:grid-cols-3 lg:grid-cols-6">
          {included.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5 text-[0.9375rem] font-medium">
              <Icon className="size-5 shrink-0 text-forest" strokeWidth={1.7} />
              {label}
            </div>
          ))}
        </Container>
      </section>

      {/* PODEJŚCIE */}
      <section className="py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow>Podejście</Eyebrow>
            <h2 className="font-display mt-5 text-4xl leading-[1.1] sm:text-5xl">
              Pacjent nie czyta strony. Szuka odpowiedzi.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
              Dlatego zaczynamy od pytań, które słyszy Twoja rejestracja, a
              dopiero potem przechodzimy do kolorów i zdjęć.
            </p>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {principles.map((p, i) => (
              <li key={p.title} className="grid gap-3 py-8 sm:grid-cols-[4rem_1fr]">
                <span className="font-display text-3xl text-coral">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* BRANŻE */}
      <section className="bg-mint-soft py-24 sm:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow>Branże</Eyebrow>
              <h2 className="font-display mt-5 text-4xl leading-[1.1] sm:text-5xl">
                Znamy specyfikę Twojego gabinetu
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                Pacjent dentysty pyta o co innego niż pacjent psychologa. Każda
                branża ma u nas własny zestaw rozwiązań.
              </p>
            </div>
            <ButtonLink href="/branze" variant="ghost">
              Wszystkie branże
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((i) => (
              <IndustryCard key={i.slug} industry={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* PROCES */}
      <section className="py-24 sm:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow>Proces</Eyebrow>
              <h2 className="font-display mt-5 text-4xl leading-[1.1] sm:text-5xl">
                Od rozmowy do pierwszej rezerwacji w 4–6 tygodni
              </h2>
            </div>
            <ButtonLink href="/proces" variant="ghost">
              Jak pracujemy
            </ButtonLink>
          </div>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((s, i) => (
              <li key={s.title} className="bg-paper p-7">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-2xl text-forest">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.8125rem] font-medium text-ink-soft">
                    {s.time}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ZGODNOŚĆ */}
      <section className="bg-ink py-24 text-paper sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-mint">
              <span className="h-px w-6 bg-coral" aria-hidden />
              Tylko branża medyczna
            </p>
            <h2 className="font-display mt-5 text-4xl leading-[1.1] sm:text-5xl">
              Wiemy, czego na stronie medycznej robić nie wolno.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-paper/75">
            <p>
              Lekarze i lekarze dentyści nie mogą się reklamować. Psycholog nie
              obiecuje efektów terapii. Formularz kontaktowy w gabinecie zbiera
              dane, o które sklep internetowy nigdy nie zapyta.
            </p>
            <p>
              Robimy strony wyłącznie dla branży medycznej, więc te zasady
              znamy na co dzień. Ty dostajesz stronę, która informuje rzetelnie
              - i właśnie dlatego budzi zaufanie.
            </p>
            <Link
              href="/blog/reklama-uslug-lekarskich-co-wolno-na-stronie"
              className="inline-block font-semibold text-mint underline decoration-mint/40 underline-offset-4 hover:decoration-mint"
            >
              Co wolno na stronie gabinetu lekarskiego →
            </Link>
          </div>
        </Container>
      </section>

      {/* BLOG */}
      <section className="py-24 sm:py-32">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Blog</Eyebrow>
              <h2 className="font-display mt-5 text-4xl leading-[1.1] sm:text-5xl">
                Wiedza dla gabinetów
              </h2>
            </div>
            <ButtonLink href="/blog" variant="ghost">
              Wszystkie wpisy
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {getAllPosts().slice(0, 3).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>

      <div className="-mt-20 sm:-mt-28">
        <CtaBand />
      </div>
    </>
  );
}
