import {
  activities,
  certifications,
  education,
  honors,
  techStack,
  uiCopy,
} from "@/lib/site";

export function ActivitiesSection() {
  const act = uiCopy.activities;
  const h = act.headings;
  return (
    <div
      id="activities"
      className="scroll-mt-28 border-t border-neutral-200 pt-20 md:scroll-mt-32 md:pt-24"
    >
      <section className="pb-12">
        <p className="text-xs font-semibold tracking-[0.25em] text-neutral-500 uppercase">
          {act.eyebrow}
        </p>
        <h2 className="mt-4 text-4xl font-bold tracking-tight text-neutral-950 md:text-5xl">
          {act.title}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)] md:text-base">
          {act.intro}
        </p>
      </section>

      <section className="grid gap-10 pb-16 lg:grid-cols-2">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8">
          <h3 className="text-lg font-semibold tracking-tight">
            {h.organizational}
          </h3>
          <ul className="mt-6 space-y-6">
            {activities.map((item) => (
              <li
                key={`${item.title}-${item.period}`}
                className="border-b border-[var(--border)] pb-6 last:border-none last:pb-0"
              >
                <p className="text-xs tracking-wide text-[var(--muted-2)] uppercase">
                  {item.period}
                </p>
                <p className="mt-2 font-medium text-foreground">{item.title}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{item.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  {item.summary}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8">
            <h3 className="text-lg font-semibold tracking-tight">
              {h.education}
            </h3>
            <ul className="mt-6 space-y-5">
              {education.map((edu) => (
                <li key={edu.school}>
                  <p className="font-medium text-foreground">{edu.school}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{edu.detail}</p>
                  <p className="mt-2 text-xs text-[var(--muted-2)]">{edu.period}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[var(--border)] bg-white p-8">
            <h3 className="text-lg font-semibold tracking-tight">
              {h.certifications}
            </h3>
            <ul className="mt-6 space-y-5">
              {certifications.map((c) => (
                <li
                  key={`${c.title}-${c.period}`}
                  className="border-b border-[var(--border)] pb-5 last:border-none last:pb-0"
                >
                  <p className="font-medium text-foreground">{c.title}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{c.detail}</p>
                  <p className="mt-2 text-xs text-[var(--muted-2)]">{c.period}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8">
            <h3 className="text-lg font-semibold tracking-tight">{h.honors}</h3>
            <ul className="mt-6 space-y-6">
              {honors.map((item) => (
                <li key={item.title} className="space-y-1">
                  <p className="text-xs font-semibold tracking-wide text-neutral-600">
                    {item.period}
                  </p>
                  <p className="font-medium text-foreground">{item.title}</p>
                  <p className="text-sm text-[var(--muted)]">{item.subtitle}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[var(--border)] bg-white p-8">
            <h3 className="text-lg font-semibold tracking-tight">
              {h.toolsetChips}
            </h3>
            <div className="mt-6 flex flex-wrap gap-2">
              {techStack.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--muted)] md:text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
