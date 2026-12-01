"use server";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message" | "consent", string>>;
};

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const industry = String(formData.get("industry") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const consent = formData.get("consent") === "on";

  const errors: ContactState["errors"] = {};
  if (name.length < 2) errors.name = "Podaj imię i nazwisko.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Podaj poprawny adres e-mail.";
  if (message.length < 10) errors.message = "Napisz kilka słów o gabinecie.";
  if (!consent) errors.consent = "Zgoda jest potrzebna, żebyśmy mogli odpowiedzieć.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors };
  }

  // TODO: podpiąć wysyłkę e-mail (np. Resend) lub zapis do CRM.
  console.log("[kontakt] nowe zgłoszenie", { name, email, phone, industry, message });

  return {
    status: "success",
    message: `Dziękujemy, ${name.split(" ")[0]}! Odezwiemy się w ciągu jednego dnia roboczego.`,
  };
}
