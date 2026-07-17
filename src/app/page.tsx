import { SiteRenderer } from "@/features/site-renderer";
import { exampleSiteSpec } from "@/shared/schemas/site-spec.example";

export default function Home() {
  return <SiteRenderer siteSpec={exampleSiteSpec} />;
}
