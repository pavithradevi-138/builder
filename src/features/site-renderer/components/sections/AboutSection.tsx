import { SectionHeading } from "@/features/site-renderer/components/shared/SectionHeading";
import { SectionImage } from "@/features/site-renderer/components/shared/SectionImage";
import { SectionShell } from "@/features/site-renderer/components/shared/SectionShell";
import type { SectionOf } from "@/features/site-renderer/types";

type AboutSectionProps = {
  readonly section: SectionOf<"about">;
};

export function AboutSection({ section }: AboutSectionProps) {
  const { props } = section;

  return (
    <SectionShell className="bg-slate-50" id={section.id}>
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            description={props.description}
            eyebrow={props.eyebrow}
            title={props.title}
          />
          <div className="mt-6 space-y-4 text-base leading-7 text-slate-600">
            {props.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          {props.image ? (
            <SectionImage
              className="aspect-[4/3] w-full rounded-lg object-cover"
              image={props.image}
            />
          ) : null}
          {props.statistics.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-3">
              {props.statistics.map((statistic) => (
                <div
                  className="rounded-lg border border-slate-200 bg-white p-4"
                  key={`${statistic.label}-${statistic.value}`}
                >
                  <p className="text-2xl font-semibold text-slate-950">
                    {statistic.value}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">{statistic.label}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </SectionShell>
  );
}
