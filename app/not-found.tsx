import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-32">
      <Container className="text-center">
        <div className="mx-auto max-w-2xl">
        <p className="font-display text-7xl text-forest">404</p>
        <h1 className="font-display mt-6 text-4xl">Nie znaleźliśmy tej strony</h1>
        <p className="mt-4 text-lg text-ink-soft">
          Mogła zostać przeniesiona albo adres ma literówkę.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/">Wróć na stronę główną</ButtonLink>
        </div>
        </div>
      </Container>
    </section>
  );
}
