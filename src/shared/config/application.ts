export const applicationConfig = {
  name: "AI Website Builder",
  description:
    "A JSON-driven website builder foundation for rendering websites from SiteSpec documents.",
  phase: {
    number: 3,
    name: "Renderer",
    status: "Complete",
  },
  principles: [
    "SiteSpec is the source of truth for generated websites.",
    "Zod validation protects the renderer from malformed JSON.",
    "Renderer behavior stays independent from business content.",
  ],
} as const;
