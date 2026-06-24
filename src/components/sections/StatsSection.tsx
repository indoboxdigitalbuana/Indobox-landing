import { PARTNERS, STATS } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function StatsSection() {
  return (
    <section className="bg-indobox-black py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Peluang Pasar"
          title="Krisis layar = pasar yang belum tergarap"
          description="Indonesia kekurangan ribuan layar. Permintaan menonton tinggi, infrastruktur terpusat di kota besar."
        />

        <div className="mb-16 grid gap-6 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/8 bg-indobox-card p-8 text-center"
            >
              <p className="text-4xl font-bold text-indobox-gold">{stat.value}</p>
              <p className="mt-2 text-sm text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="mb-6 text-sm uppercase tracking-wider text-white/40">
            Selaras dengan agenda nasional
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {PARTNERS.map((partner) => (
              <span
                key={partner}
                className="rounded-full border border-white/10 bg-indobox-navy/50 px-5 py-2 text-sm text-white/70"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
