import { CalendarCheck, MapPin, Star } from "lucide-react";

const slots = ["9:00", "10:30", "12:15", "14:00", "15:45", "17:30"];

/** Ilustracja: przykładowa strona gabinetu w oknie przeglądarki. */
export function HeroMock() {
  return (
    <div className="relative" aria-hidden>
      <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_30px_80px_-30px_rgba(20,33,30,0.35)]">
        {/* pasek przeglądarki */}
        <div className="flex items-center gap-2 border-b border-ink/8 bg-paper-deep/60 px-4 py-3">
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="size-2.5 rounded-full bg-ink/15" />
          <span className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-[11px] text-ink-soft">
            gabinet-lipowa.pl
          </span>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between text-[11px] text-ink-soft">
            <span className="font-display text-sm font-medium text-ink">
              Gabinet Lipowa
            </span>
            <span className="hidden gap-4 sm:flex">
              <span>Zabiegi</span>
              <span>Cennik</span>
              <span>Zespół</span>
              <span>Kontakt</span>
            </span>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-forest">
                Stomatologia · Lublin
              </p>
              <p className="font-display mt-2 text-[1.65rem] leading-[1.1]">
                Leczenie bez pośpiechu i bez niespodzianek w cenniku.
              </p>
              <div className="mt-4 space-y-1.5 text-[11px] text-ink-soft">
                <p className="flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-forest" /> ul. Lipowa 12,
                  parter, parking
                </p>
                <p className="flex items-center gap-1.5">
                  <CalendarCheck className="size-3.5 text-forest" /> pon–pt
                  8:00–19:00
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-mint-soft p-4">
              <p className="text-[11px] font-semibold text-forest-deep">
                Wolne terminy · wtorek
              </p>
              <div className="mt-3 grid grid-cols-3 gap-1.5">
                {slots.map((s, i) => (
                  <span
                    key={s}
                    className={`rounded-md py-1.5 text-center text-[11px] font-semibold ${
                      i === 1
                        ? "bg-forest text-paper"
                        : "bg-white text-ink-soft"
                    }`}
                  >
                    {s}
                  </span>
                ))}
              </div>
              <span className="mt-3 block rounded-md bg-ink py-2 text-center text-[11px] font-semibold text-paper">
                Umów wizytę
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            {["Higienizacja", "Leczenie kanałowe", "Implanty"].map((t) => (
              <div
                key={t}
                className="rounded-lg border border-ink/8 px-3 py-2.5 text-[11px] font-medium"
              >
                {t}
                <span className="mt-1 block h-1 w-8 rounded bg-ink/10" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* pływające karty */}
      <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-xl border border-ink/8 bg-white px-4 py-3 shadow-lg sm:-left-10">
        <span className="grid size-9 place-items-center rounded-full bg-mint text-forest">
          <CalendarCheck className="size-4.5" />
        </span>
        <span className="text-xs leading-tight">
          <span className="block font-semibold">Nowa rezerwacja</span>
          <span className="text-ink-soft">wtorek, 10:30</span>
        </span>
      </div>
      <div className="absolute -top-5 -right-3 hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-paper shadow-lg sm:flex">
        <Star className="size-3.5 fill-coral text-coral" />
        Widoczny w Mapach Google
      </div>
    </div>
  );
}
