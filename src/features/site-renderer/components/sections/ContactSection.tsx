import { SectionHeading } from "@/features/site-renderer/components/shared/SectionHeading";
import { SectionShell } from "@/features/site-renderer/components/shared/SectionShell";
import type { SectionOf } from "@/features/site-renderer/types";

type ContactSectionProps = {
  readonly section: SectionOf<"contact">;
};

const fieldTypeByName = {
  name: "text",
  email: "email",
  phone: "tel",
  message: "text",
} as const;

export function ContactSection({ section }: ContactSectionProps) {
  const { props } = section;

  return (
    <SectionShell className="bg-white" id={section.id}>
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            description={props.description}
            eyebrow={props.eyebrow}
            title={props.title}
          />
          <div className="mt-8 space-y-4">
            {props.methods.map((method) => {
              const content = (
                <>
                  <span className="block text-sm font-semibold text-slate-500">
                    {method.label}
                  </span>
                  <span className="mt-1 block text-base text-slate-950">
                    {method.value}
                  </span>
                </>
              );

              return method.href ? (
                <a
                  className="block rounded-lg border border-slate-200 p-4"
                  href={method.href}
                  key={`${method.label}-${method.value}`}
                >
                  {content}
                </a>
              ) : (
                <div
                  className="rounded-lg border border-slate-200 p-4"
                  key={`${method.label}-${method.value}`}
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
        {props.form?.enabled ? (
          <form className="rounded-lg border border-slate-200 bg-slate-50 p-6">
            <div className="grid gap-4">
              {props.form.fields.map((field) => (
                <label className="grid gap-2" key={field}>
                  <span className="text-sm font-medium capitalize text-slate-700">
                    {field}
                  </span>
                  {field === "message" ? (
                    <textarea className="min-h-32 rounded-md border border-slate-300 bg-white px-3 py-2" />
                  ) : (
                    <input
                      className="min-h-11 rounded-md border border-slate-300 bg-white px-3 py-2"
                      type={fieldTypeByName[field]}
                    />
                  )}
                </label>
              ))}
            </div>
            <button
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
              type="button"
            >
              {props.form.submitLabel}
            </button>
          </form>
        ) : null}
      </div>
    </SectionShell>
  );
}
