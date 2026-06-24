import { COMPARISON, PRODUCT_FEATURES } from "@/lib/constants";
import { Card } from "@/components/ui/SectionHeading";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function ProductSection() {
  return (
    <section className="bg-indobox-elevated py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Produk"
          title="Cinema Box — bioskop lengkap dalam satu unit"
          description="Micro-cinema modular berkapasitas 50 kursi. Dibangun cepat, biaya rendah, pengalaman menonton setara bioskop konvensional."
        />

        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_FEATURES.map((feature) => (
            <Card key={feature.title}>
              <h3 className="mb-2 font-semibold text-indobox-gold">
                {feature.title}
              </h3>
              <p className="text-sm text-white/60">{feature.description}</p>
            </Card>
          ))}
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/8">
          <table className="w-full min-w-[500px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/8 bg-indobox-navy/50">
                <th className="px-6 py-4 font-semibold text-white">Faktor</th>
                <th className="px-6 py-4 font-semibold text-indobox-gold">
                  Indobox Cinema
                </th>
                <th className="px-6 py-4 font-semibold text-white/60">
                  Bioskop Konvensional
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row, i) => (
                <tr
                  key={row.factor}
                  className={i % 2 === 0 ? "bg-indobox-card" : "bg-indobox-black/50"}
                >
                  <td className="px-6 py-4 font-medium text-white">
                    {row.factor}
                  </td>
                  <td className="px-6 py-4 text-indobox-gold">{row.indobox}</td>
                  <td className="px-6 py-4 text-white/50">{row.conventional}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 text-center">
          <Button href="/produk" variant="primary">
            Lihat Detail Produk
          </Button>
        </div>
      </div>
    </section>
  );
}
