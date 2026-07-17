import type { ComponentType } from "react";
import type {
  SiteSpec,
  SiteSpecLink,
  SiteSpecSection,
  SiteSpecSectionType,
} from "@/shared/types/site-spec";

export type SiteRendererProps = {
  readonly siteSpec: SiteSpec;
};

export type SectionOf<Type extends SiteSpecSectionType> = Extract<
  SiteSpecSection,
  { type: Type }
>;

export type SectionComponent<Type extends SiteSpecSectionType> = ComponentType<{
  readonly section: SectionOf<Type>;
}>;

export type SectionRegistry = {
  readonly [Type in SiteSpecSectionType]: SectionComponent<Type>;
};

export type LinkProps = {
  readonly link: SiteSpecLink;
  readonly className?: string;
};
