import { parseSiteSpec } from "./site-spec.ts";

const fixture = {
  version: "1.0.0",
  site: {
    name: "Schema Validation Fixture",
    industry: "General Services",
    locale: "en-US",
  },
  seo: {
    title: "Schema Validation Fixture",
    description: "Runtime validation fixture for the SiteSpec schema.",
    noIndex: true,
  },
  theme: {
    name: "Modern",
    colors: {
      primary: "#2563eb",
      background: "#ffffff",
      surface: "#f8fafc",
      border: "#e2e8f0",
      text: "#0f172a",
      muted: "#64748b",
      accent: "#14b8a6",
    },
    typography: {
      headingFont: "Arial",
      bodyFont: "Arial",
    },
    radius: {
      sm: "4px",
      md: "8px",
      lg: "12px",
    },
    spacing: {
      sectionBlock: "80px",
      containerInline: "24px",
      componentGap: "24px",
    },
  },
  navigation: {
    logo: {
      text: "Schema Validation Fixture",
    },
    links: [
      {
        label: "Services",
        href: "#services",
      },
    ],
  },
  sections: [
    {
      id: "hero",
      type: "hero",
      enabled: true,
      props: {
        title: "Validated JSON becomes safe application data",
        description: "The schema accepts complete, renderer-ready SiteSpec data.",
        alignment: "left",
      },
    },
    {
      id: "footer",
      type: "footer",
      enabled: true,
      props: {
        columns: [],
        legalText: "All rights reserved.",
        socialLinks: [],
      },
    },
  ],
};

parseSiteSpec(fixture);
