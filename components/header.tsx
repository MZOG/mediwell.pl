"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";
import { Container, Logo } from "@/components/ui";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <Container className="flex h-[4.25rem] items-center justify-between">
        <Link href="/" aria-label="Mediwell - strona główna">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Główna">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-mint text-forest-deep"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/kontakt"
            className="ml-3 rounded-full bg-ink px-5 py-2.5 text-[0.9375rem] font-semibold text-paper transition-colors hover:bg-forest"
          >
            Bezpłatna wycena
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 rounded-full p-2 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Zamknij menu" : "Otwórz menu"}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </Container>

      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-line bg-paper md:hidden"
          aria-label="Główna"
        >
          <Container className="flex flex-col py-4">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b border-line/60 py-4 font-display text-2xl ${
                  isActive(item.href) ? "text-forest" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/kontakt"
              className="mt-5 rounded-full bg-forest px-5 py-3.5 text-center font-semibold text-paper"
            >
              Bezpłatna wycena
            </Link>
          </Container>
        </nav>
      )}
    </header>
  );
}
