import type { z } from "zod";
import type {
  alignmentSchema,
  imageAssetSchema,
  linkSchema,
  navigationSchema,
  sectionSchema,
  sectionTypeSchema,
  seoSchema,
  siteSpecSchema,
  themeSchema,
} from "@/shared/schemas/site-spec";

export type SiteSpec = z.infer<typeof siteSpecSchema>;
export type SiteSpecSeo = z.infer<typeof seoSchema>;
export type SiteSpecTheme = z.infer<typeof themeSchema>;
export type SiteSpecNavigation = z.infer<typeof navigationSchema>;
export type SiteSpecSection = z.infer<typeof sectionSchema>;
export type SiteSpecSectionType = z.infer<typeof sectionTypeSchema>;
export type SiteSpecLink = z.infer<typeof linkSchema>;
export type SiteSpecImageAsset = z.infer<typeof imageAssetSchema>;
export type SiteSpecAlignment = z.infer<typeof alignmentSchema>;
