import { ButtonLink, Container } from "@/components/ui";

export function CtaBand({
  title = "Porozmawiajmy o stronie Twojego gabinetu",
  text = "30 minut, bez zobowiązań. Powiemy, co poprawić od razu, nawet jeśli nie zdecydujesz się na współpracę.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-forest px-7 py-14 text-paper sm:px-14 sm:py-20">
          <svg
            className="pointer-events-none absolute -right-16 -bottom-24 size-[26rem] text-forest-deep"
            viewBox="0 0 100 100"
            aria-hidden
          >
            <rect x="38" y="8" width="24" height="84" rx="12" fill="currentColor" />
            <rect x="8" y="38" width="84" height="24" rx="12" fill="currentColor" />
          </svg>
          <div className="relative max-w-2xl">
            <h2 className="font-display text-4xl leading-[1.1] sm:text-5xl">
              {title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-paper/75">{text}</p>
            <div className="mt-9 flex flex-wrap gap-3 [&_a]:bg-paper [&_a]:text-forest-deep [&_a:hover]:bg-mint">
              <ButtonLink href="/kontakt">Umów bezpłatną rozmowę</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
