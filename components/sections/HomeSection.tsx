import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { ProfilePhoto } from "@/components/ProfilePhoto";
import { SkillMarquee } from "@/components/home/SkillMarquee";
import { site, uiCopy } from "@/lib/site";

export function HomeSection() {
  const h = uiCopy.home;
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full max-w-full scroll-mt-28 flex-col bg-white md:scroll-mt-32 overflow-hidden"
      aria-label={uiCopy.nav.sections.home}
    >
      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pt-6 pb-10 sm:px-6 md:pb-12 md:pt-10">
        <div className="flex w-full flex-col items-center gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
          <div className="min-w-0 flex-1">
            <p className="mb-2 text-[var(--muted)] text-3xl font-semibold">
              {site.heroLead}
            </p>
            <div className="space-y-2 md:space-y-4">
                <h1 className="text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
                  {site.name}
                </h1>
            </div>
            <p className="mt-10 max-w-xl text-sm text-[var(--muted)] md:text-base">
              {h.intro.nobold} <span className="font-bold">{h.intro.bold}</span>
            </p>
            <div className="mt-4 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={site.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={h.quickContactAria.linkedin}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 text-neutral-950 transition-colors hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
                >
                  <FaLinkedinIn className="h-5 w-5 shrink-0" aria-hidden />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  aria-label={h.quickContactAria.email}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 text-neutral-950 transition-colors hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
                >
                  <HiOutlineMail className="h-5 w-5 shrink-0" aria-hidden />
                </a>
                <a
                  href={`https://wa.me/${site.phoneWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={h.quickContactAria.phone}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 text-neutral-950 transition-colors hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
                >
                  <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden />
                </a>
              </div>
              <div className="flex flex-wrap gap-3 mt-10">
                <a
                  href="#about"
                  className="rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  {h.buttons.knowMore}
                </a>
                <a
                  href={site.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:border-neutral-950"
                >
                  {h.buttons.downloadCv}
                </a>
              </div>
            </div>
          </div>
          <div className="flex shrink-0 justify-center lg:justify-end lg:pt-4">
            <ProfilePhoto
              priority
              className="mx-auto"
              wClass="w-full max-w-[320px]"
              hClass="h-[320px] md:h-[420px]"
            />
          </div>
        </div>
      </div>

      <div className="w-full shrink-0">
        <SkillMarquee />
      </div>
    </section>
  );
}
