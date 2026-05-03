import { BioParagraphs } from "@/components/about/BioParagraphs";
import { Skills } from "@/components/about/Skills";
import { Toolset } from "@/components/about/Toolset";
import { profileBio, profileStats, uiCopy } from "@/lib/site";

export function AboutSection() {
  const a = uiCopy.about;
  return (
    <div
      id="about"
      className="scroll-mt-28 border-t border-neutral-200 px-5 pt-20 sm:px-6 md:scroll-mt-32 md:pt-24"
    >
      <section className="">
        <div className="min-w-0 flex-1">
          <header className="space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase md:text-2xl">
              {a.eyebrow}
            </p>
            <div className="h-1 w-12 rounded-full bg-neutral-950 md:w-14" />
          </header>
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-14 xl:gap-16">
            <BioParagraphs paragraphs={profileBio} />
            <aside className="w-full shrink-0 lg:sticky lg:top-32 lg:w-72 xl:w-80">
              <div className="flex flex-col gap-4">
                {profileStats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-neutral-200 bg-[var(--surface)] px-6 py-5 shadow-[0_10px_36px_-16px_rgba(10,10,10,0.12)]"
                  >
                    <p className="text-3xl font-bold tabular-nums tracking-tight text-neutral-950 md:text-[2rem]">
                      {s.value}
                    </p>
                    <p className="mt-2 text-[11px] font-semibold tracking-[0.16em] text-neutral-500 uppercase md:text-xs">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <div className="mt-16 space-y-14 border-t border-neutral-200 pt-14 md:mt-20 md:space-y-16 md:pt-16">
        <Skills />
        <Toolset />
      </div>
    </div>
  );
}
