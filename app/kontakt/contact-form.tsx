"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { industries } from "@/lib/industries";
import { sendContact, type ContactState } from "./actions";

const initial: ContactState = { status: "idle" };

const field =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[0.9375rem] outline-none transition-colors placeholder:text-ink/35 focus:border-forest focus:ring-2 focus:ring-mint";

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-coral">
      {text}
    </p>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-start rounded-[var(--radius-card)] bg-mint-soft p-8 sm:p-10">
        <CheckCircle2 className="size-10 text-forest" strokeWidth={1.6} />
        <p className="font-display mt-5 text-3xl">Wiadomość wysłana</p>
        <p className="mt-3 text-lg leading-relaxed text-ink-soft">
          {state.message}
        </p>
      </div>
    );
  }

  const e = state.errors ?? {};

  return (
    <form
      action={action}
      noValidate
      className="rounded-[var(--radius-card)] border border-line bg-white/70 p-6 sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Imię i nazwisko *
          <input
            name="name"
            autoComplete="name"
            className={field}
            aria-invalid={!!e.name}
            aria-describedby="err-name"
          />
          <FieldError id="err-name" text={e.name} />
        </label>
        <label className="block text-sm font-semibold">
          E-mail *
          <input
            name="email"
            type="email"
            autoComplete="email"
            className={field}
            aria-invalid={!!e.email}
            aria-describedby="err-email"
          />
          <FieldError id="err-email" text={e.email} />
        </label>
        <label className="block text-sm font-semibold">
          Telefon
          <input name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
        <label className="block text-sm font-semibold">
          Branża
          <select name="industry" className={field} defaultValue="">
            <option value="" disabled>
              Wybierz…
            </option>
            {industries.map((i) => (
              <option key={i.slug} value={i.name}>
                {i.name}
              </option>
            ))}
            <option value="Inna">Inna</option>
          </select>
        </label>
        <label className="block text-sm font-semibold sm:col-span-2">
          O gabinecie i potrzebach *
          <textarea
            name="message"
            rows={5}
            placeholder="Np. mam gabinet psychologiczny w Poznaniu, obecna strona jest nieaktualna, chcę dodać rezerwacje online."
            className={field}
            aria-invalid={!!e.message}
            aria-describedby="err-message"
          />
          <FieldError id="err-message" text={e.message} />
        </label>
      </div>

      <label className="mt-6 flex gap-3 text-sm leading-relaxed text-ink-soft">
        <input
          type="checkbox"
          name="consent"
          className="mt-1 size-4 shrink-0 accent-forest"
          aria-describedby="err-consent"
        />
        <span>
          Zgadzam się na przetwarzanie podanych danych w celu odpowiedzi na
          zapytanie. Administratorem danych jest Mediwell. Prosimy nie podawać
          w formularzu informacji o stanie zdrowia.
          <FieldError id="err-consent" text={e.consent} />
        </span>
      </label>

      <button
        type="submit"
        disabled={pending}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 font-semibold text-paper transition-colors hover:bg-forest-deep disabled:opacity-60"
      >
        {pending && <Loader2 className="size-4 animate-spin" />}
        {pending ? "Wysyłanie…" : "Wyślij wiadomość"}
      </button>
    </form>
  );
}
