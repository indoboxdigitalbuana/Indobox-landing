"use client";

import { useState } from "react";
import { FAQ } from "@/lib/constants";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-indobox-elevated py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="Pertanyaan yang sering diajukan"
        />

        <div className="space-y-3">
          {FAQ.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl border border-white/8 bg-indobox-card"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className="pr-4 font-medium text-white">
                    {item.question}
                  </span>
                  <span
                    className={`shrink-0 text-indobox-gold transition-transform ${isOpen ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-white/8 px-6 py-4">
                    <p className="text-sm leading-relaxed text-white/60">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
