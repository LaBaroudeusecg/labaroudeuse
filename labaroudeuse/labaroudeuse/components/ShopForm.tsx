"use client";
// Modulo per i negozi. Per ora apre il programma di posta con la richiesta già compilata.
// In futuro si potrà collegare a un servizio di moduli o a un CRM.
import { useState } from "react";
import type { Dictionary } from "@/lib/dictionary";

type Props = { t: Dictionary["forShops"]; email: string; collections: { slug: string; name: string }[] };

export default function ShopForm({ t, email, collections }: Props) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const interest = data.getAll("interest").join(", ");
    const lines = [
      `${t.shopName}: ${data.get("shop")}`,
      `${t.contactName}: ${data.get("name")}`,
      `${t.email}: ${data.get("email")}`,
      `${t.city}: ${data.get("city")}`,
      `${t.country}: ${data.get("country")}`,
      `${t.website}: ${data.get("website")}`,
      `${t.interest}: ${interest}`,
      "",
      String(data.get("message") ?? ""),
    ];
    const subject = `${t.formTitle} – ${data.get("shop")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-grid">
        <label>{t.shopName}<input name="shop" required /></label>
        <label>{t.contactName}<input name="name" required /></label>
        <label>{t.email}<input name="email" type="email" required /></label>
        <label>{t.website}<input name="website" type="url" placeholder="https://" /></label>
        <label>{t.city}<input name="city" required /></label>
        <label>{t.country}<input name="country" required /></label>
      </div>
      <fieldset>
        <legend>{t.interest}</legend>
        <div className="checks">
          {collections.map((c) => (
            <label key={c.slug} className="check"><input type="checkbox" name="interest" value={c.name} /> {c.name}</label>
          ))}
        </div>
      </fieldset>
      <label>{t.message}<textarea name="message" rows={5} /></label>
      <button type="submit" className="btn btn-dark">{t.send}</button>
      <p className="small muted">{sent ? t.sent : t.mailFallback}</p>
    </form>
  );
}
