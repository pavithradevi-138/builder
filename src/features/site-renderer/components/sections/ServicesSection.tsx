import { SectionHeading } from "@/features/site-renderer/components/shared/SectionHeading";
import { SectionShell } from "@/features/site-renderer/components/shared/SectionShell";
import { SiteLink } from "@/features/site-renderer/components/shared/SiteLink";
import type { SectionOf } from "@/features/site-renderer/types";

type ServicesSectionProps = {
  readonly section: SectionOf<"services">;
};

export function ServicesSection({ section }: ServicesSectionProps) {
  const { props } = section;

  return (
    <SectionShell className="bg-white" id={section.id}>
      <SectionHeading
        description={props.description}
        eyebrow={props.eyebrow}
        title={props.title}
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {props.items.map((item) => (
          <article
            className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
            key={item.title}
          >
            {item.icon ? (
              <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
                {item.icon}
              </p>
            ) : null}
            <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {item.description}
            </p>
            {item.action ? (
              <SiteLink
                className="mt-5 inline-flex text-sm font-semibold text-slate-950"
                link={item.action}
              />
            ) : null}
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
