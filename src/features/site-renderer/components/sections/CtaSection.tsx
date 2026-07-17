import { SectionShell } from "@/features/site-renderer/components/shared/SectionShell";
import { SiteLink } from "@/features/site-renderer/components/shared/SiteLink";
import type { SectionOf } from "@/features/site-renderer/types";

type CtaSectionProps = {
  readonly section: SectionOf<"cta">;
};

export function CtaSection({ section }: CtaSectionProps) {
  const { props } = section;

  return (
    <SectionShell className="bg-slate-950" id={section.id}>
      <div className="flex flex-col items-center text-center">
        {props.eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
            {props.eyebrow}
          </p>
        ) : null}
        <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-normal text-white sm:text-4xl">
          {props.title}
        </h2>
        {props.description ? (
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            {props.description}
          </p>
        ) : null}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {props.actions.map((action) => (
            <SiteLink
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-950"
              key={`${action.label}-${action.href}`}
              link={action}
            />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
