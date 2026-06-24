import { HOLDING } from "@/lib/constants";
import { Card } from "@/components/ui/SectionHeading";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EcosystemSection() {
  return (
    <section className="bg-indobox-black py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Ekosistem"
          title="Holding terintegrasi"
          description="Bukan sekadar konsep — Indobox didukung empat entitas yang menangani F&B, konstruksi, teknologi, dan konten film."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {HOLDING.map((item) => (
            <Card key={item.name}>
              <span className="mb-2 inline-block rounded-full bg-indobox-navy px-3 py-1 text-xs font-medium text-indobox-gold">
                {item.role}
              </span>
              <h3 className="mb-2 text-lg font-semibold text-white">
                {item.name}
              </h3>
              <p className="text-sm text-white/60">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
