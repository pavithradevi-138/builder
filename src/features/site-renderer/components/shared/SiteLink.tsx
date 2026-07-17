import type { LinkProps } from "@/features/site-renderer/types";

export function SiteLink({ link, className }: LinkProps) {
  const target = link.target === "blank" ? "_blank" : undefined;
  const rel = link.target === "blank" ? "noreferrer" : undefined;

  return (
    <a className={className} href={link.href} rel={rel} target={target}>
      {link.label}
    </a>
  );
}
