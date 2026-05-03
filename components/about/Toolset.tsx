import { ToolsetItemIcon } from "@/components/about/toolsetIcons";
import { skillCategories, uiCopy } from "@/lib/site";

export function Toolset() {
  const t = uiCopy.toolset;
  return (
    <section className="pb-2 md:pb-6">
      <div className="max-w-3xl space-y-3">
        <h2 className="mt-4 text-4xl font-semibold tracking-[0.2em] text-neutral-500 uppercase md:text-4xl">
          {t.title}
        </h2>
        <div className="h-1 w-12 rounded-full bg-neutral-950 md:w-14" />
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {skillCategories.map((cat) => (
          <div
            key={cat.title}
            className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 md:p-8"
          >
            <h3 className="text-lg font-semibold tracking-tight text-neutral-950">
              {cat.title}
            </h3>
            <ul className="mt-6 grid grid-cols-2 gap-2">
              {cat.items.map((item) => (
                <li key={item} className="min-w-0">
                  <span
                    className="flex h-16 w-full items-center gap-2 rounded-full border border-neutral-200/90 bg-white px-2 py-1.5 text-xs font-medium text-neutral-800 shadow-[0_1px_0_rgba(10,10,10,0.04)]"
                    title={item}
                  >
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-50 ring-1 ring-neutral-200/70">
                      <ToolsetItemIcon name={item} />
                    </span>
                    <span className="line-clamp-2 min-w-0 flex-1 leading-snug">
                      {item}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
