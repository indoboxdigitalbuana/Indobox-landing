import { INVESTOR_PRICING, VIEWER_PRICING } from "@/lib/constants";
import { Card } from "@/components/ui/SectionHeading";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function PricingPreview() {
  return (
    <section className="bg-indobox-elevated py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Harga"
          title="Transparan untuk semua pihak"
          description="Harga tiket terjangkau untuk penonton, skema investasi jelas untuk mitra."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Untuk Penonton
            </h3>
            <ul className="space-y-4">
              {VIEWER_PRICING.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start justify-between border-b border-white/8 pb-4 last:border-0"
                >
                  <div>
                    <p className="font-medium text-white">{item.label}</p>
                    <p className="text-xs text-white/50">{item.note}</p>
                  </div>
                  <p className="font-semibold text-indobox-gold">{item.price}</p>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Untuk Investor
            </h3>
            <ul className="space-y-4">
              {INVESTOR_PRICING.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start justify-between border-b border-white/8 pb-4 last:border-0"
                >
                  <div>
                    <p className="font-medium text-white">{item.label}</p>
                    <p className="text-xs text-white/50">{item.note}</p>
                  </div>
                  <p className="font-semibold text-indobox-gold">{item.price}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Button href="/harga" variant="primary">
            Lihat Semua Harga
          </Button>
        </div>
      </div>
    </section>
  );
}
