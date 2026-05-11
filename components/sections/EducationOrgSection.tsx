import { HiOutlineAcademicCap, HiOutlineUsers } from "react-icons/hi";
import { activities, education, uiCopy } from "@/lib/site";

export function EducationOrgSection() {
  const s = uiCopy.educationOrg;
  const h = s.headings;

  return (
    <section
      id="education-org"
      className="scroll-mt-28 border-t border-neutral-200 px-5 pt-20 sm:px-6 md:scroll-mt-32 md:pt-24"
    >
      {/* HEADER */}
      <header className="mx-auto max-w-6xl">
        <p className="text-[11px] font-semibold tracking-[0.35em] text-neutral-500 uppercase">
          {s.eyebrow}
        </p>

        <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-neutral-950 md:text-5xl">
              {s.title}
            </h2>

            <div className="mt-4 h-1 w-14 rounded-full bg-neutral-950" />
          </div>

          {/* Optional Intro */}
          {/* 
          <p className="max-w-md text-sm leading-relaxed text-neutral-600 md:text-base">
            {s.intro}
          </p> 
          */}
        </div>
      </header>

      {/* CONTENT */}
      <div className="mx-auto mt-14 grid max-w-6xl gap-8 pb-20 lg:grid-cols-[380px_minmax(0,1fr)] lg:items-start md:mt-16 md:pb-24">
        
        {/* EDUCATION */}
        <section>
          <div className="sticky top-28 rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-md md:p-8">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-neutral-950 text-white">
                <HiOutlineAcademicCap className="h-5 w-5" aria-hidden />
              </span>

              <div>
                <p className="text-[11px] font-semibold tracking-[0.25em] text-neutral-500 uppercase">
                  {h.educationKicker}
                </p>

                <h3 className="mt-1 text-lg font-semibold tracking-tight text-neutral-950">
                  {h.education}
                </h3>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              {education.map((edu) => (
                <div key={edu.school}>
                  <p className="text-xs font-semibold tabular-nums text-neutral-500">
                    {edu.period}
                  </p>

                  <h4 className="mt-2 text-lg font-bold tracking-tight text-neutral-950">
                    {edu.school}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ORGANIZATIONS */}
        <section>
          <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-950 text-white shadow-xl">
            
            {/* HEADER */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-7 py-6 md:px-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                  <HiOutlineUsers className="h-5 w-5" aria-hidden />
                </span>

                <div>
                  <p className="text-[11px] font-semibold tracking-[0.25em] text-white/50 uppercase">
                    {h.organizationsKicker}
                  </p>

                  <h3 className="mt-1 text-xl font-semibold tracking-tight">
                    {h.organizations}
                  </h3>
                </div>
              </div>

            </div>

            {/* LIST */}
            <div className="divide-y divide-white/10">
              {activities.map((item) => (
                <div
                  key={`${item.title}-${item.period}`}
                  className="group relative overflow-hidden px-7 py-7 transition-all duration-300 hover:bg-white/[0.04] md:px-8"
                >
                  {/* Hover Accent */}
                  <div className="absolute left-0 top-0 h-full w-1 bg-transparent transition-colors duration-300 group-hover:bg-white/40" />

                  <p className="text-xs font-semibold tracking-wide text-white/45 uppercase">
                    {item.period}
                  </p>

                  <h4 className="mt-2 text-lg font-semibold tracking-tight">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-sm font-medium text-white/70">
                    {item.role}
                  </p>

                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}