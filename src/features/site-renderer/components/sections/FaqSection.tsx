import { SectionHeading } from "@/features/site-renderer/components/shared/SectionHeading";
import { SectionShell } from "@/features/site-renderer/components/shared/SectionShell";
import type { SectionOf } from "@/features/site-renderer/types";

type FaqSectionProps = {
  readonly section: SectionOf<"faq">;
};

export function FaqSection({ section }: FaqSectionProps) {
  const { props } = section;

  return (
    <SectionShell className="bg-slate-50" id={section.id}>
      <SectionHeading
        description={props.description}
        eyebrow={props.eyebrow}
        title={props.title}
      />
      <div className="mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
        {props.items.map((item) => (
          <article className="p-6" key={item.question}>
            <h3 className="font-semibold text-slate-950">{item.question}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.answer}</p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
