import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";
import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description:
    "Hubungi tim Indobox Cinema untuk informasi investasi, kerja sama film, dan pertanyaan umum.",
};

export default function ContactPage() {
  return (
    <PageLayout
      eyebrow="Kontak"
      title="Hubungi Kami"
      description="Tim Indobox siap membantu pertanyaan seputar investasi Cinema Box, kerja sama konten film, dan informasi umum."
    >
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ContactForm />
        </div>

        <div className="space-y-6 lg:col-span-2">
          <Card>
            <h3 className="mb-3 font-semibold text-white">Email</h3>
            <a
              href={`mailto:${CONTACT.email}`}
              className="text-sm text-indobox-gold hover:underline"
            >
              {CONTACT.email}
            </a>
          </Card>

          <Card>
            <h3 className="mb-3 font-semibold text-white">Alamat Kantor</h3>
            <p className="text-sm leading-relaxed text-white/60">
              {CONTACT.address}
            </p>
          </Card>

          <Card>
            <h3 className="mb-3 font-semibold text-white">Investor</h3>
            <p className="mb-3 text-sm text-white/60">
              Untuk simulasi ROI dan detail kemitraan, kunjungi portal investor.
            </p>
            <a
              href="https://investor.indobox.id"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-indobox-gold hover:underline"
            >
              investor.indobox.id →
            </a>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
