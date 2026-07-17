import { PhaseBadge } from "@/shared/components/PhaseBadge";
import { applicationConfig } from "@/shared/config/application";

export default function Home() {
  const { name, description, phase, principles } = applicationConfig;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-6 py-16 sm:px-8">
        <PhaseBadge
          label={`Phase ${phase.number}: ${phase.name}`}
          status={phase.status}
        />

        <div className="mt-8 max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            {name}
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">{description}</p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {principles.map((principle) => (
            <article
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              key={principle}
            >
              <p className="text-sm leading-6 text-slate-700">{principle}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
