import {
  HiOutlineBadgeCheck,
  HiOutlineSparkles,
} from "react-icons/hi";

import {
  certifications,
  honors,
  uiCopy,
} from "@/lib/site";

export function CertificationsSection() {
  const s = uiCopy.certificationsSection;

  return (
    <section
      id="certifications"
      className="scroll-mt-28 border-t border-neutral-200 px-5 pt-20 sm:px-6 md:scroll-mt-32 md:pt-24"
    >
      {/* HEADER */}
      <header className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold tracking-[0.35em] text-neutral-500 uppercase">
            {s.eyebrow}
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-neutral-950 md:text-5xl">
            {s.title}
          </h2>

          <div className="mt-4 h-1 w-14 rounded-full bg-neutral-950" />

          {/* <p className="mt-6 text-sm leading-relaxed text-neutral-600 md:text-base">
            {s.intro}
          </p> */}
        </div>
      </header>

      {/* CONTENT */}
      <div className="mx-auto mt-14 max-w-6xl pb-20 md:mt-16 md:pb-24">
        
        {/* CERTIFICATIONS */}
        <section>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-neutral-500 uppercase">
                Certifications
              </p>

              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-950">
                Licenses & Programs
              </h3>
            </div>

          </div>

          {/* GRID */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {certifications.map((c) => (
              <article
                key={`${c.title}-${c.period}`}
                className="group rounded-3xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-xl"
              >
                {/* TOP */}
                <div className="flex items-start justify-between gap-4">
                  
                  {/* CERT ICON */}
                  <div className="flex h-8 w-24 items-center justify-center overflow-hidden p-0">
                    {c.icon ? (
                      <img
                        src={c.icon}
                        alt={c.title}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <HiOutlineBadgeCheck
                        className="h-6 w-6 text-neutral-700"
                        aria-hidden
                      />
                    )}
                  </div>

                  {/* PERIOD */}
                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
                    {c.period}
                  </span>
                </div>

                {/* CONTENT */}
                <div className="mt-6">
                  <h4 className="text-base font-semibold leading-snug tracking-tight text-neutral-950">
                    {c.title}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    {c.detail}
                  </p>
                </div>

                {/* FOOTER */}
                <div className="mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-neutral-400 uppercase">
                    Verified
                  </span>

                  <span className="text-xs text-neutral-500">
                    {s.cardNote}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section className="mt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-neutral-500 uppercase">
                Achievements
              </p>

              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-neutral-950">
                Awards & Recognition
              </h3>
            </div>

          </div>

          {/* LIST */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-neutral-200 bg-white">
            {honors.map((item, index) => (
              <article
                key={item.title}
                className={`group flex gap-5 px-6 py-6 transition-colors duration-300 hover:bg-neutral-50 md:px-7 ${
                  index !== honors.length - 1
                    ? "border-b border-neutral-200"
                    : ""
                }`}
              >
                {/* ICON */}
                <div className="shrink-0">
                  <span className="inline-flex h-12 w-12 items-center justify-center text-white">
                    {item.icon ? (
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <HiOutlineBadgeCheck
                        className="h-5 w-5"
                        aria-hidden
                      />
                    )}
                  </span>
                </div>

                {/* CONTENT */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    
                    <div>
                      <h4 className="text-base font-semibold leading-snug tracking-tight text-neutral-950">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                        {item.subtitle}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
                      {item.period}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}