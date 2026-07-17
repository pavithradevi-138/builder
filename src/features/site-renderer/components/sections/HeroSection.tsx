import { SectionImage } from "@/features/site-renderer/components/shared/SectionImage";
import { SectionShell } from "@/features/site-renderer/components/shared/SectionShell";
import { SiteLink } from "@/features/site-renderer/components/shared/SiteLink";
import type { SectionOf } from "@/features/site-renderer/types";

type HeroSectionProps = {
  readonly section: SectionOf<"hero">;
};

const alignmentClassName = {
  left: "items-start text-left",
  center: "items-center text-center",
  right: "items-end text-right",
} as const;

export function HeroSection({ section }: HeroSectionProps) {
  const { props } = section;

  return (
    <SectionShell className="bg-white" id={section.id}>
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className={`flex flex-col ${alignmentClassName[props.alignment]}`}>
          {props.eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              {props.eyebrow}
            </p>
          ) : null}
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
            {props.title}
          </h1>
          {props.description ? (
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              {props.description}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-3">
            {props.primaryAction ? (
              <SiteLink
                className="inline-flex min-h-11 items-center justify-center rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
                link={props.primaryAction}
              />
            ) : null}
            {props.secondaryAction ? (
              <SiteLink
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800"
                link={props.secondaryAction}
              />
            ) : null}
          </div>
        </div>
        {props.media ? (
          <SectionImage
            className="aspect-[4/3] w-full rounded-lg object-cover"
            image={props.media}
          />
        ) : null}
      </div>
    </SectionShell>
  );
}
