import { z } from "zod";

const nonEmptyString = z.string().trim().min(1);
const urlString = z.url();
const hexColor = z
  .string()
  .trim()
  .regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/, "Expected a valid hex color.");

export const sectionTypeSchema = z.enum([
  "hero",
  "about",
  "services",
  "gallery",
  "testimonials",
  "faq",
  "cta",
  "contact",
  "footer",
]);

export const linkTargetSchema = z.enum(["self", "blank"]);

export const alignmentSchema = z.enum(["left", "center", "right"]);

export const linkSchema = z.strictObject({
  label: nonEmptyString,
  href: nonEmptyString,
  target: linkTargetSchema.default("self"),
});

export const imageAssetSchema = z.strictObject({
  src: nonEmptyString,
  alt: nonEmptyString,
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
});

export const seoSchema = z.strictObject({
  title: nonEmptyString.max(70),
  description: nonEmptyString.max(180),
  canonicalUrl: urlString.optional(),
  ogImage: imageAssetSchema.optional(),
  noIndex: z.boolean().default(false),
});

export const themeSchema = z.strictObject({
  name: nonEmptyString,
  colors: z.strictObject({
    primary: hexColor,
    background: hexColor,
    surface: hexColor,
    border: hexColor,
    text: hexColor,
    muted: hexColor,
    accent: hexColor.optional(),
  }),
  typography: z.strictObject({
    headingFont: nonEmptyString,
    bodyFont: nonEmptyString,
  }),
  radius: z.strictObject({
    sm: nonEmptyString,
    md: nonEmptyString,
    lg: nonEmptyString,
  }),
  spacing: z.strictObject({
    sectionBlock: nonEmptyString,
    containerInline: nonEmptyString,
    componentGap: nonEmptyString,
  }),
});

export const navigationSchema = z.strictObject({
  logo: z
    .strictObject({
      text: nonEmptyString.optional(),
      image: imageAssetSchema.optional(),
    })
    .refine((logo) => Boolean(logo.text ?? logo.image), {
      message: "Logo requires text or image.",
    }),
  links: z.array(linkSchema).min(1),
  cta: linkSchema.optional(),
});

const baseSectionSchema = z.strictObject({
  id: z
    .string()
    .trim()
    .min(1)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use kebab-case section ids."),
  enabled: z.boolean().default(true),
});

const textBlockSchema = z.strictObject({
  eyebrow: nonEmptyString.optional(),
  title: nonEmptyString,
  description: nonEmptyString.optional(),
});

const statisticSchema = z.strictObject({
  label: nonEmptyString,
  value: nonEmptyString,
});

const heroSectionSchema = baseSectionSchema.extend({
  type: z.literal("hero"),
  props: textBlockSchema.extend({
    primaryAction: linkSchema.optional(),
    secondaryAction: linkSchema.optional(),
    media: imageAssetSchema.optional(),
    alignment: alignmentSchema.default("left"),
  }),
});

const aboutSectionSchema = baseSectionSchema.extend({
  type: z.literal("about"),
  props: textBlockSchema.extend({
    body: z.array(nonEmptyString).min(1),
    image: imageAssetSchema.optional(),
    statistics: z.array(statisticSchema).default([]),
  }),
});

const servicesSectionSchema = baseSectionSchema.extend({
  type: z.literal("services"),
  props: textBlockSchema.extend({
    items: z
      .array(
        z.strictObject({
          title: nonEmptyString,
          description: nonEmptyString,
          icon: nonEmptyString.optional(),
          action: linkSchema.optional(),
        }),
      )
      .min(1),
  }),
});

const gallerySectionSchema = baseSectionSchema.extend({
  type: z.literal("gallery"),
  props: textBlockSchema.extend({
    images: z.array(imageAssetSchema).min(1),
  }),
});

const testimonialsSectionSchema = baseSectionSchema.extend({
  type: z.literal("testimonials"),
  props: textBlockSchema.extend({
    items: z
      .array(
        z.strictObject({
          quote: nonEmptyString,
          name: nonEmptyString,
          role: nonEmptyString.optional(),
          avatar: imageAssetSchema.optional(),
        }),
      )
      .min(1),
  }),
});

const faqSectionSchema = baseSectionSchema.extend({
  type: z.literal("faq"),
  props: textBlockSchema.extend({
    items: z
      .array(
        z.strictObject({
          question: nonEmptyString,
          answer: nonEmptyString,
        }),
      )
      .min(1),
  }),
});

const ctaSectionSchema = baseSectionSchema.extend({
  type: z.literal("cta"),
  props: textBlockSchema.extend({
    actions: z.array(linkSchema).min(1),
  }),
});

const contactMethodSchema = z.strictObject({
  label: nonEmptyString,
  value: nonEmptyString,
  href: nonEmptyString.optional(),
});

const contactSectionSchema = baseSectionSchema.extend({
  type: z.literal("contact"),
  props: textBlockSchema.extend({
    methods: z.array(contactMethodSchema).min(1),
    form: z
      .strictObject({
        enabled: z.boolean(),
        fields: z.array(z.enum(["name", "email", "phone", "message"])).min(1),
        submitLabel: nonEmptyString,
      })
      .optional(),
  }),
});

const footerSectionSchema = baseSectionSchema.extend({
  type: z.literal("footer"),
  props: z.strictObject({
    columns: z
      .array(
        z.strictObject({
          title: nonEmptyString,
          links: z.array(linkSchema).min(1),
        }),
      )
      .default([]),
    legalText: nonEmptyString,
    socialLinks: z.array(linkSchema).default([]),
  }),
});

export const sectionSchema = z.discriminatedUnion("type", [
  heroSectionSchema,
  aboutSectionSchema,
  servicesSectionSchema,
  gallerySectionSchema,
  testimonialsSectionSchema,
  faqSectionSchema,
  ctaSectionSchema,
  contactSectionSchema,
  footerSectionSchema,
]);

export const siteSpecSchema = z.strictObject({
  version: nonEmptyString,
  site: z.strictObject({
    name: nonEmptyString,
    industry: nonEmptyString,
    locale: nonEmptyString,
  }),
  seo: seoSchema,
  theme: themeSchema,
  navigation: navigationSchema,
  sections: z.array(sectionSchema).min(1),
});

export function parseSiteSpec(input: unknown) {
  return siteSpecSchema.parse(input);
}

export function safeParseSiteSpec(input: unknown) {
  return siteSpecSchema.safeParse(input);
}
