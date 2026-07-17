export const applicationConfig = {
  name: "AI Website Builder",
  description:
    "A JSON-driven website builder foundation for rendering websites from SiteSpec documents.",
  phase: {
    number: 1,
    name: "Project Setup",
    status: "Complete",
  },
  principles: [
    "SiteSpec is the source of truth for generated websites.",
    "Renderer behavior stays independent from business content.",
    "Features remain modular and phase-scoped.",
  ],
} as const;
