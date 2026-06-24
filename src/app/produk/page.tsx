import type { Metadata } from "next";
import Image from "next/image";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/SectionHeading";
import { COMPARISON, PRODUCT_FEATURES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Produk",
  description:
    "Cinema Box Indobox — unit bioskop mikro modular 50 kursi dengan proyektor 4K dan surround 7.1.",
};

const LOCATIONS = [
  "Kawasan permukiman dekat alun-alun & fasilitas warga",
  "Kawasan industri & transit hub",
  "Pegunungan / desa wisata",
  "Kawasan pesisir & pusat keramaian",
];

export default function ProdukPage() {
  return (
    <PageLayout
      eyebrow="Produk"
      title="Cinema Box"
      description="Satu unit bioskop lengkap berkapasitas 50 kursi. Dibangun dalam 1–2 minggu, siap beroperasi dengan Cinematic Café sebagai sumber pendapatan tambahan."
    >
      <div className="mb-12 overflow-hidden rounded-2xl">
        <Image
          src="/images/cinema-cikembar.jpeg"
          alt="Lokasi Cinema Box Indobox"
          width={1200}
          height={600}
          className="h-64 w-full object-cover sm:h-80"
        />
      </div>

      <div className="mb-12 grid gap-4 sm:grid-cols-2">
        {PRODUCT_FEATURES.map((feature) => (
          <Card key={feature.title}>
            <h3 className="mb-2 font-semibold text-indobox-gold">
              {feature.title}
            </h3>
            <p className="text-sm text-white/60">{feature.description}</p>
          </Card>
        ))}
      </div>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-semibold text-white">
          Lokasi yang cocok
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {LOCATIONS.map((loc) => (
            <li
              key={loc}
              className="flex items-start gap-2 rounded-lg border border-white/8 bg-indobox-card px-4 py-3 text-sm text-white/70"
            >
              <span className="text-indobox-gold">✓</span>
              {loc}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-semibold text-white">
          Perbandingan dengan bioskop konvensional
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-white/8">
          <table className="w-full min-w-[500px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/8 bg-indobox-navy/50">
                <th className="px-6 py-4 font-semibold text-white">Faktor</th>
                <th className="px-6 py-4 font-semibold text-indobox-gold">
                  Indobox
                </th>
                <th className="px-6 py-4 font-semibold text-white/60">
                  Konvensional
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row, i) => (
                <tr
                  key={row.factor}
                  className={i % 2 === 0 ? "bg-indobox-card" : "bg-indobox-black/50"}
                >
                  <td className="px-6 py-4 text-white">{row.factor}</td>
                  <td className="px-6 py-4 text-indobox-gold">{row.indobox}</td>
                  <td className="px-6 py-4 text-white/50">{row.conventional}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="flex flex-wrap gap-4">
        <Button href="/harga" variant="primary">
          Lihat Harga
        </Button>
        <Button href="https://investor.indobox.id" variant="outline" external>
          Info Investasi
        </Button>
      </div>
    </PageLayout>
  );
}
