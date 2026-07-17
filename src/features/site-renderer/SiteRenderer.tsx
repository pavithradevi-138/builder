import type { ComponentType } from "react";
import { SiteNavigation } from "@/features/site-renderer/components/SiteNavigation";
import { sectionRegistry } from "@/features/site-renderer/registry/sectionRegistry";
import type { SiteRendererProps } from "@/features/site-renderer/types";
import type { SiteSpecSection } from "@/shared/types/site-spec";

type RegisteredSectionComponent = ComponentType<{
  readonly section: SiteSpecSection;
}>;

export function SiteRenderer({ siteSpec }: SiteRendererProps) {
  const enabledSections = siteSpec.sections.filter((section) => section.enabled);

  return (
    <div className="min-h-screen bg-white text-slate-950">
      <SiteNavigation navigation={siteSpec.navigation} />
      <main>
        {enabledSections.map((section) => {
          const SectionComponent = sectionRegistry[
            section.type
          ] as RegisteredSectionComponent;

          return <SectionComponent key={section.id} section={section} />;
        })}
      </main>
    </div>
  );
}
