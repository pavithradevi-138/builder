import { AboutSection } from "@/features/site-renderer/components/sections/AboutSection";
import { ContactSection } from "@/features/site-renderer/components/sections/ContactSection";
import { CtaSection } from "@/features/site-renderer/components/sections/CtaSection";
import { FaqSection } from "@/features/site-renderer/components/sections/FaqSection";
import { FooterSection } from "@/features/site-renderer/components/sections/FooterSection";
import { GallerySection } from "@/features/site-renderer/components/sections/GallerySection";
import { HeroSection } from "@/features/site-renderer/components/sections/HeroSection";
import { ServicesSection } from "@/features/site-renderer/components/sections/ServicesSection";
import { TestimonialsSection } from "@/features/site-renderer/components/sections/TestimonialsSection";
import type { SectionRegistry } from "@/features/site-renderer/types";

export const sectionRegistry = {
  hero: HeroSection,
  about: AboutSection,
  services: ServicesSection,
  gallery: GallerySection,
  testimonials: TestimonialsSection,
  faq: FaqSection,
  cta: CtaSection,
  contact: ContactSection,
  footer: FooterSection,
} satisfies SectionRegistry;
