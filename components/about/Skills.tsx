import { aboutSkills, uiCopy } from "@/lib/site";

export function Skills() {
  const t = uiCopy.skills;
  return (
    <section className="pb-2 md:pb-4">
      <div className="max-w-3xl space-y-3">
        <h2 className="mt-4 text-4xl font-semibold tracking-[0.2em] text-neutral-500 uppercase md:text-4xl">
          {t.title}
        </h2>
        <div className="h-1 w-12 rounded-full bg-neutral-950 md:w-14" />
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {aboutSkills.map((label) => (
          <li key={label}>
            <div className="flex min-h-[5.25rem] items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-5 py-6 text-center text-sm font-semibold tracking-tight text-neutral-950 shadow-[0_1px_0_rgba(10,10,10,0.04)] md:min-h-[5.5rem] md:text-base">
              {label}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
