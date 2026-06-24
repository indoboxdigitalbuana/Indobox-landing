import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="bg-indobox-black py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Siap bergabung dengan{" "}
          <span className="text-indobox-gold">#ScreenForAll</span>?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/60">
          Hubungi tim Indobox untuk informasi investasi, kerja sama konten film,
          atau kunjungi lokasi Cinema Box terdekat.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="/hubungi-kami" variant="primary">
            Hubungi Kami
          </Button>
          <Button href="https://investor.indobox.id" variant="outline" external>
            Portal Investor
          </Button>
        </div>
      </div>
    </section>
  );
}
