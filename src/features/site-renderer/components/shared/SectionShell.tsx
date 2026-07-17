import type { ReactNode } from "react";

type SectionShellProps = {
  readonly id: string;
  readonly children: ReactNode;
  readonly className?: string;
};

export function SectionShell({ id, children, className }: SectionShellProps) {
  return (
    <section className={className} id={id}>
      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8 lg:py-20">
        {children}
      </div>
    </section>
  );
}
