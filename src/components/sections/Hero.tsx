import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/cinema-cikembar.jpeg"
          alt="Lokasi Cinema Box Indobox Cikembar"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-indobox-black via-indobox-black/90 to-indobox-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,184,74,0.12),transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-indobox-gold">
          #ScreenForAll
        </p>
        <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Bioskop dekat Anda.{" "}
          <span className="text-indobox-gold">Layar untuk semua.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
          Cinema Box modular — 50 kursi, proyektor 4K, surround 7.1. Tiket
          terjangkau mulai Rp 18.000. Peluang investasi dan distribusi film ke
          seluruh Indonesia.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button variant="outline" disabled>
            Beli Tiket — Segera Hadir
          </Button>
          <Button href="https://investor.indobox.id" variant="primary" external>
            Peluang Investasi
          </Button>
          <Button href="/hubungi-kami" variant="secondary">
            Kerja Sama Film
          </Button>
        </div>
      </div>
    </section>
  );
}
