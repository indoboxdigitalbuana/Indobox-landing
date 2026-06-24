import { AUDIENCES } from "@/lib/constants";
import { Card } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AudienceSection() {
  return (
    <section className="bg-indobox-black py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Untuk Siapa"
          title="Satu platform, tiga peluang"
          description="Indobox melayani penonton, investor, dan production house dalam satu ekosistem bioskop mikro."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {AUDIENCES.map((item) => (
            <Card key={item.title} className="flex flex-col">
              <span className="mb-4 text-3xl" aria-hidden>
                {item.icon}
              </span>
              <h3 className="mb-2 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-white/60">
                {item.description}
              </p>
              <Button
                href={item.cta.href}
                variant="outline"
                external={item.cta.href.startsWith("http")}
                className="w-full"
              >
                {item.cta.label}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
