import { SectionHeading } from "@/features/site-renderer/components/shared/SectionHeading";
import { SectionShell } from "@/features/site-renderer/components/shared/SectionShell";
import type { SectionOf } from "@/features/site-renderer/types";

type TestimonialsSectionProps = {
  readonly section: SectionOf<"testimonials">;
};

export function TestimonialsSection({ section }: TestimonialsSectionProps) {
  const { props } = section;

  return (
    <SectionShell className="bg-white" id={section.id}>
      <SectionHeading
        align="center"
        description={props.description}
        eyebrow={props.eyebrow}
        title={props.title}
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {props.items.map((item) => (
          <figure
            className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
            key={`${item.name}-${item.quote}`}
          >
            <blockquote className="text-base leading-7 text-slate-700">
              {item.quote}
            </blockquote>
            <figcaption className="mt-5">
              <p className="font-semibold text-slate-950">{item.name}</p>
              {item.role ? (
                <p className="text-sm text-slate-500">{item.role}</p>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </SectionShell>
  );
}
