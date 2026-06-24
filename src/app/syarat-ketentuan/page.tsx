import type { Metadata } from "next";
import { PageLayout, ProseSection } from "@/components/layout/PageLayout";
import { TERMS_SECTIONS } from "@/lib/content/terms";
import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description: "Syarat dan ketentuan penggunaan situs web dan layanan Indobox Cinema.",
};

export default function TermsPage() {
  return (
    <PageLayout
      eyebrow="Legal"
      title="Syarat dan Ketentuan"
      description="Dokumen ini mengatur penggunaan situs web dan layanan Indobox Cinema serta entitas afiliasinya."
    >
      <p className="mb-8 text-sm text-white/50">
        Terakhir diperbarui: 24 Juni 2026
      </p>

      <p className="mb-10 text-sm leading-relaxed text-white/70">
        Dengan mengakses atau menggunakan situs web ini, Anda dianggap telah
        membaca, memahami, dan menyetujui Syarat dan Ketentuan ini. Jika Anda
        tidak setuju, harap hentikan penggunaan situs web ini.
      </p>

      {TERMS_SECTIONS.map((section) => (
        <ProseSection
          key={section.title}
          title={section.title}
          content={section.content}
        />
      ))}

      <section className="mt-10 rounded-2xl border border-white/8 bg-indobox-card p-6">
        <h2 className="mb-4 text-xl font-semibold text-indobox-gold">
          14. Kontak
        </h2>
        <p className="text-sm text-white/70">
          Untuk pertanyaan terkait Syarat dan Ketentuan ini, hubungi:
        </p>
        <ul className="mt-3 space-y-1 text-sm text-white/70">
          <li>
            <strong className="text-white">Indobox Digital Buana</strong>
          </li>
          <li>
            Email:{" "}
            <a
              href={`mailto:${CONTACT.email}`}
              className="text-indobox-gold hover:underline"
            >
              {CONTACT.email}
            </a>
          </li>
          <li>Alamat: {CONTACT.address}</li>
        </ul>
      </section>
    </PageLayout>
  );
}
