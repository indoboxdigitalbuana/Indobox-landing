"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/constants";
import { Card } from "@/components/ui/SectionHeading";

const CATEGORIES = [
  "Penonton / Umum",
  "Investor",
  "Production House",
  "Media & Lainnya",
] as const;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const phone = data.get("phone") as string;
    const category = data.get("category") as string;
    const message = data.get("message") as string;

    const subject = encodeURIComponent(`[Indobox] ${category} — ${name}`);
    const body = encodeURIComponent(
      `Nama: ${name}\nEmail: ${email}\nTelepon: ${phone}\nKategori: ${category}\n\nPesan:\n${message}`,
    );

    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  const inputClass =
    "w-full rounded-lg border border-white/10 bg-indobox-black px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-indobox-gold/50 focus:outline-none focus:ring-1 focus:ring-indobox-gold/30";

  if (submitted) {
    return (
      <Card className="text-center">
        <p className="text-lg font-semibold text-indobox-gold">
          Terima kasih!
        </p>
        <p className="mt-2 text-sm text-white/60">
          Klien email Anda akan terbuka. Jika tidak terbuka otomatis, kirim
          email ke{" "}
          <a
            href={`mailto:${CONTACT.email}`}
            className="text-indobox-gold hover:underline"
          >
            {CONTACT.email}
          </a>
        </p>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm text-white/70">
            Nama Lengkap *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className={inputClass}
            placeholder="Nama Anda"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm text-white/70">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={inputClass}
            placeholder="email@contoh.com"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm text-white/70">
            Nomor Telepon
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={inputClass}
            placeholder="08xx xxxx xxxx"
          />
        </div>
        <div>
          <label
            htmlFor="category"
            className="mb-1.5 block text-sm text-white/70"
          >
            Kategori *
          </label>
          <select
            id="category"
            name="category"
            required
            className={inputClass}
            defaultValue=""
          >
            <option value="" disabled>
              Pilih kategori
            </option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm text-white/70">
          Pesan *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={inputClass}
          placeholder="Tulis pesan Anda di sini..."
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-indobox-gold px-5 py-3 text-sm font-semibold text-indobox-black transition-colors hover:bg-indobox-gold-hover sm:w-auto"
      >
        Kirim Pesan
      </button>
    </form>
  );
}
