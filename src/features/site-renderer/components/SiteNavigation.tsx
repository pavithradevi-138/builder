import Image from "next/image";
import { SiteLink } from "@/features/site-renderer/components/shared/SiteLink";
import type { SiteSpecNavigation } from "@/shared/types/site-spec";

type SiteNavigationProps = {
  readonly navigation: SiteSpecNavigation;
};

export function SiteNavigation({ navigation }: SiteNavigationProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-6 px-6 sm:px-8">
        <a className="text-base font-semibold text-slate-950" href="#">
          {navigation.logo.image ? (
            <Image
              alt={navigation.logo.image.alt}
              className="h-9 w-auto"
              height={navigation.logo.image.height ?? 72}
              src={navigation.logo.image.src}
              unoptimized
              width={navigation.logo.image.width ?? 160}
            />
          ) : (
            navigation.logo.text
          )}
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {navigation.links.map((link) => (
            <SiteLink
              className="text-sm font-medium text-slate-600"
              key={`${link.label}-${link.href}`}
              link={link}
            />
          ))}
        </div>
        {navigation.cta ? (
          <SiteLink
            className="inline-flex min-h-10 items-center justify-center rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white"
            link={navigation.cta}
          />
        ) : null}
      </nav>
    </header>
  );
}
