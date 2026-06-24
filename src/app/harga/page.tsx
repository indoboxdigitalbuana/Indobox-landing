import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/SectionHeading";
import { INVESTOR_PRICING, VIEWER_PRICING } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Harga",
  description:
    "Harga tiket bioskop Indobox dan paket investasi Cinema Box — transparan untuk penonton dan investor.",
};

export default function HargaPage() {
  return (
    <PageLayout
      eyebrow="Harga"
      title="Harga & Paket"
      description="Informasi harga tiket untuk penonton dan paket investasi Cinema Box. Production house — hubungi kami untuk diskusi kerja sama."
    >
      <div className="mb-12 grid gap-8 lg:grid-cols-2">
        <Card>
          <h2 className="mb-6 text-xl font-semibold text-white">
            Harga Tiket Penonton
          </h2>
          <ul className="space-y-5">
            {VIEWER_PRICING.map((item) => (
              <li
                key={item.label}
                className="border-b border-white/8 pb-5 last:border-0"
              >
                <div className="flex justify-between">
                  <span className="font-medium text-white">{item.label}</span>
                  <span className="font-bold text-indobox-gold">{item.price}</span>
                </div>
                <p className="mt-1 text-xs text-white/50">{item.note}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-white/40">
            * Harga dapat berbeda per lokasi dan promosi. Platform pembelian
            tiket akan segera hadir.
          </p>
        </Card>

        <Card>
          <h2 className="mb-6 text-xl font-semibold text-white">
            Paket Investasi
          </h2>
          <ul className="space-y-5">
            {INVESTOR_PRICING.map((item) => (
              <li
                key={item.label}
                className="border-b border-white/8 pb-5 last:border-0"
              >
                <div className="flex justify-between">
                  <span className="font-medium text-white">{item.label}</span>
                  <span className="font-bold text-indobox-gold">{item.price}</span>
                </div>
                <p className="mt-1 text-xs text-white/50">{item.note}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Button href="https://investor.indobox.id" variant="primary" external>
              Simulasi ROI di Portal Investor
            </Button>
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="mb-3 text-xl font-semibold text-white">
          Production House
        </h2>
        <p className="mb-6 text-sm text-white/60">
          Untuk kerja sama distribusi film, lisensi konten, dan jadwal tayang di
          jaringan Cinema Box Indobox, silakan hubungi tim kami. Model komersial
          disepakati secara case-by-case.
        </p>
        <Button href="/hubungi-kami" variant="outline">
          Hubungi Tim Konten
        </Button>
      </Card>
    </PageLayout>
  );
}
