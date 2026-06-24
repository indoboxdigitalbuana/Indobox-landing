import type { Metadata } from "next";
import { PageLayout, ProseSection } from "@/components/layout/PageLayout";
import { REFUND_SECTIONS } from "@/lib/content/refund";
import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Pengembalian Dana",
  description:
    "Kebijakan pengembalian dana tiket bioskop, booking fee investor, dan layanan Indobox Cinema.",
};

export default function RefundPage() {
  return (
    <PageLayout
      eyebrow="Legal"
      title="Kebijakan Pengembalian Dana"
      description="Ketentuan dan prosedur pengembalian dana untuk tiket, booking fee investor (LOI), dan layanan lainnya."
    >
      <p className="mb-8 text-sm text-white/50">
        Terakhir diperbarui: 24 Juni 2026
      </p>

      {REFUND_SECTIONS.map((section) => (
        <ProseSection
          key={section.title}
          title={section.title}
          content={section.content}
        />
      ))}

      <section className="mt-10 rounded-2xl border border-indobox-gold/20 bg-indobox-navy/30 p-6">
        <h2 className="mb-3 text-lg font-semibold text-white">
          Butuh bantuan?
        </h2>
        <p className="text-sm text-white/70">
          Email:{" "}
          <a
            href={`mailto:${CONTACT.email}`}
            className="text-indobox-gold hover:underline"
          >
            {CONTACT.email}
          </a>
          <br />
          Alamat: {CONTACT.address}
        </p>
      </section>
    </PageLayout>
  );
}
