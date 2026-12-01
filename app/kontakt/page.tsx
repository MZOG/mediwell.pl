import type { Metadata } from "next";
import { Clock, Mail, Phone } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui";
import { site } from "@/lib/site";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Umów bezpłatną, 30-minutową rozmowę o stronie Twojego gabinetu. Wycena w 48 godzin.",
};

const nextSteps = [
  "Odpisujemy w ciągu jednego dnia roboczego.",
  "Umawiamy 30-minutową rozmowę - telefonicznie lub online.",
  "W ciągu 48 h dostajesz propozycję zakresu i wycenę.",
];

export default function ContactPage() {
  return (
    <section className="pt-16 pb-24 sm:pt-24 sm:pb-32">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>Kontakt</Eyebrow>
          <h1 className="font-display mt-5 text-[2.5rem] leading-[1.05] sm:text-6xl">
            Porozmawiajmy o Twoim gabinecie
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            Opisz krótko, czym się zajmujesz i czego potrzebujesz. Pierwsza
            rozmowa jest bezpłatna i do niczego nie zobowiązuje.
          </p>

          <ol className="mt-10 space-y-4">
            {nextSteps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mint font-display text-forest-deep">
                  {i + 1}
                </span>
                <span className="pt-1 leading-relaxed">{s}</span>
              </li>
            ))}
          </ol>

          <div className="mt-12 space-y-4 border-t border-line pt-8">
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 text-lg font-semibold hover:text-forest">
              <Mail className="size-5 text-forest" /> {site.email}
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-lg font-semibold hover:text-forest">
              <Phone className="size-5 text-forest" /> {site.phone}
            </a>
            <p className="flex items-center gap-3 text-ink-soft">
              <Clock className="size-5 text-forest" /> pon–pt, 9:00–17:00
            </p>
          </div>
        </div>

        <ContactForm />
      </Container>
    </section>
  );
}
