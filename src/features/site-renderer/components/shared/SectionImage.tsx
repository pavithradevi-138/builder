import Image from "next/image";
import type { SiteSpecImageAsset } from "@/shared/types/site-spec";

type SectionImageProps = {
  readonly image: SiteSpecImageAsset;
  readonly className?: string;
};

export function SectionImage({ image, className }: SectionImageProps) {
  return (
    <Image
      alt={image.alt}
      className={className}
      height={image.height ?? 800}
      src={image.src}
      unoptimized
      width={image.width ?? 1200}
    />
  );
}
