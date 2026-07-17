import { SectionHeading } from "@/features/site-renderer/components/shared/SectionHeading";
import { SectionImage } from "@/features/site-renderer/components/shared/SectionImage";
import { SectionShell } from "@/features/site-renderer/components/shared/SectionShell";
import type { SectionOf } from "@/features/site-renderer/types";

type GallerySectionProps = {
  readonly section: SectionOf<"gallery">;
};

export function GallerySection({ section }: GallerySectionProps) {
  const { props } = section;

  return (
    <SectionShell className="bg-slate-50" id={section.id}>
      <SectionHeading
        description={props.description}
        eyebrow={props.eyebrow}
        title={props.title}
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {props.images.map((image) => (
          <SectionImage
            className="aspect-[4/3] w-full rounded-lg object-cover"
            image={image}
            key={image.src}
          />
        ))}
      </div>
    </SectionShell>
  );
}
