import { parseSiteSpec } from "@/shared/schemas/site-spec";
import type { SiteSpec } from "@/shared/types/site-spec";

export const exampleSiteSpec = parseSiteSpec({
  version: "1.0.0",
  site: {
    name: "Demo Business",
    industry: "General Services",
    locale: "en-US",
  },
  seo: {
    title: "Demo Business",
    description: "A validated example SiteSpec for schema verification.",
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
      text: "Demo Business",
    },
    links: [
      {
        label: "Services",
        href: "#services",
      },
      {
        label: "Contact",
        href: "#contact",
      },
    ],
    cta: {
      label: "Get Started",
      href: "#contact",
    },
  },
  sections: [
    {
      id: "hero",
      type: "hero",
      enabled: true,
      props: {
        eyebrow: "Demo SiteSpec",
        title: "A website described entirely by JSON",
        description:
          "This sample is rendered by the Phase 3 registry without hardcoded section content.",
        primaryAction: {
          label: "View Services",
          href: "#services",
        },
        alignment: "left",
      },
    },
    {
      id: "services",
      type: "services",
      enabled: true,
      props: {
        title: "Services",
        description: "Reusable service data for renderer components.",
        items: [
          {
            title: "Planning",
            description: "Structured content for a reusable website block.",
          },
          {
            title: "Delivery",
            description: "Validated JSON that can be stored and rendered.",
          },
        ],
      },
    },
    {
      id: "contact",
      type: "contact",
      enabled: true,
      props: {
        title: "Contact",
        description: "Contact information is supplied by the SiteSpec.",
        methods: [
          {
            label: "Email",
            value: "hello@example.com",
            href: "mailto:hello@example.com",
          },
        ],
        form: {
          enabled: true,
          fields: ["name", "email", "message"],
          submitLabel: "Send Message",
        },
      },
    },
    {
      id: "footer",
      type: "footer",
      enabled: true,
      props: {
        columns: [
          {
            title: "Explore",
            links: [
              {
                label: "Services",
                href: "#services",
              },
            ],
          },
        ],
        legalText: "© 2026 Demo Business. All rights reserved.",
        socialLinks: [],
      },
    },
  ],
}) satisfies SiteSpec;
