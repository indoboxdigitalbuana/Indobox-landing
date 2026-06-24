import { type ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

type PageLayoutProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function PageLayout({ eyebrow, title, description, children }: PageLayoutProps) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <SectionHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
        align="left"
      />
      {children}
    </article>
  );
}

type ProseSectionProps = {
  title: string;
  content: string;
};

export function ProseSection({ title, content }: ProseSectionProps) {
  const paragraphs = content.split("\n\n");

  return (
    <section className="mb-10">
      <h2 className="mb-4 text-xl font-semibold text-indobox-gold">{title}</h2>
      <div className="space-y-4 text-sm leading-relaxed text-white/70">
        {paragraphs.map((para, i) => (
          <p key={i} className="whitespace-pre-line">
            {renderInlineMarkdown(para)}
          </p>
        ))}
      </div>
    </section>
  );
}

function renderInlineMarkdown(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}
