import { HiOutlineOfficeBuilding } from "react-icons/hi";
import { experiences, uiCopy } from "@/lib/site";

export function ExperienceSection() {
  const x = uiCopy.experience;
  return (
    <div
      id="experience"
      className="scroll-mt-28 border-t border-neutral-200 px-5 pt-20 sm:px-6 md:scroll-mt-32 md:pt-24"
    >
      <header className="mx-auto max-w-3xl">
        <p className="text-[11px] font-semibold tracking-[0.35em] text-neutral-500 uppercase">
          {x.eyebrow}
        </p>
        <h2 className="mt-4 text-4xl font-bold tracking-tight text-neutral-950 md:text-5xl">
          {x.title}
        </h2>
        <div className="mt-4 h-1 w-12 rounded-full bg-neutral-950 md:w-14" />
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-neutral-600 md:text-base">
          {x.intro}
        </p>
      </header>

      <div className="mx-auto mt-14 max-w-3xl space-y-8 pb-20 md:mt-16 md:space-y-10 md:pb-24">
        {experiences.map((job, index) => (
          <article
            key={`${job.title}-${index}`}
            className="overflow-hidden rounded-3xl border border-neutral-200/90 bg-(--surface) shadow-[0_14px_44px_-28px_rgba(10,10,10,0.25)] transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_56px_-24px_rgba(10,10,10,0.22)]"
          >
            <div className="flex flex-col gap-3 border-b border-neutral-200/70 bg-white/60 px-6 py-4 backdrop-blur-[2px] md:flex-row md:items-center md:justify-between md:px-8 md:py-5">
              <span className="inline-flex w-fit rounded-full bg-neutral-950 px-3.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
                {job.periodBadge}
              </span>
              <span className="text-xs font-medium tabular-nums text-neutral-500 md:text-sm">
                {job.period}
              </span>
            </div>

            <div className="space-y-6 px-6 py-7 md:px-8 md:py-8">
              <div>
                <h3 className="text-lg font-bold leading-snug tracking-tight text-neutral-950 md:text-xl">
                  {job.title}
                </h3>
                <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-neutral-600">
                  <HiOutlineOfficeBuilding
                    className="h-4 w-4 shrink-0 text-neutral-400"
                    aria-hidden
                  />
                  <span>
                    <span className="font-medium text-neutral-800">
                      {job.org}
                    </span>
                    <span className="text-neutral-300">{x.orgLocationSep}</span>
                    <span className="text-neutral-600">{job.location}</span>
                  </span>
                </p>
              </div>

              <ul className="space-y-3.5 text-sm leading-relaxed text-neutral-600 md:text-[15px] md:leading-[1.65]">
                {job.bullets.map((b, idx) => (
                  <li
                    key={idx}
                    className="flex gap-3.5 pl-0.5"
                  >
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400"
                      aria-hidden
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {"highlights" in job && job.highlights?.length ? (
                <div className="rounded-2xl border border-neutral-200/80 bg-white/80 p-5 md:p-6">
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-neutral-500 uppercase">
                    {x.highlightsHeading}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-neutral-700 md:text-[15px]">
                    {job.highlights.map((line, hi) => (
                      <li key={hi} className="flex gap-3">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-950"
                          aria-hidden
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
