import { SectionShell } from "@/features/site-renderer/components/shared/SectionShell";
import { SiteLink } from "@/features/site-renderer/components/shared/SiteLink";
import type { SectionOf } from "@/features/site-renderer/types";

type FooterSectionProps = {
  readonly section: SectionOf<"footer">;
};

export function FooterSection({ section }: FooterSectionProps) {
  const { props } = section;

  return (
    <SectionShell className="bg-slate-950 text-white" id={section.id}>
      <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
        <p className="text-sm leading-6 text-slate-300">{props.legalText}</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {props.columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-semibold text-white">{column.title}</h2>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <SiteLink
                      className="text-sm text-slate-300"
                      link={link}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {props.socialLinks.length > 0 ? (
        <div className="mt-8 flex flex-wrap gap-4 border-t border-white/10 pt-6">
          {props.socialLinks.map((link) => (
            <SiteLink
              className="text-sm font-medium text-slate-300"
              key={`${link.label}-${link.href}`}
              link={link}
            />
          ))}
        </div>
      ) : null}
    </SectionShell>
  );
}
