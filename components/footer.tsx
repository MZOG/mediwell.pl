import Link from "next/link";
import { site } from "@/lib/site";
import { industries } from "@/lib/industries";
import { Container, Logo } from "@/components/ui";

export function Footer() {
  return (
    <footer className="bg-ink text-paper/80">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="text-paper">
            <Logo />
          </div>
          <p className="mt-5 max-w-sm leading-relaxed">
            Strony internetowe dla gabinetów, klinik i specjalistów medycznych.
            Rzetelne, szybkie i widoczne w Google.
          </p>
          <div className="mt-6 space-y-1.5 text-paper">
            <a href={`mailto:${site.email}`} className="block hover:text-mint">
              {site.email}
            </a>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="block hover:text-mint"
            >
              {site.phone}
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-paper/50">
            Branże
          </p>
          <ul className="mt-4 space-y-2.5">
            {industries.map((i) => (
              <li key={i.slug}>
                <Link href={`/branze/${i.slug}`} className="hover:text-paper">
                  {i.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-paper/50">
            Mediwell
          </p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href="/" className="hover:text-paper">
                Strona główna
              </Link>
            </li>
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-paper">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-paper/10 py-6 text-sm text-paper/50 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Mediwell</p>
        <p>Projektowane z myślą o pacjentach.</p>
      </Container>
    </footer>
  );
}
