import { useEffect, useState } from "react";

import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineCode,
  HiOutlineExternalLink,
  HiOutlineX,
} from "react-icons/hi";

import { projects, uiCopy } from "@/lib/site";

export function ProjectsSection() {
  const p = uiCopy.projects;

  const [activeProject, setActiveProject] =
    useState<(typeof projects)[number] | null>(null);

  const [currentImage, setCurrentImage] = useState(0);

  const getImageSrc = (proj: (typeof projects)[number]) =>
    proj.photos?.[0] ?? `/project/${proj.slug}/1.png`;

  const getGalleryPhotos = (proj: (typeof projects)[number]) =>
    proj.photos?.length
      ? proj.photos
      : [
          `/project/${proj.slug}/1.png`,
          `/project/${proj.slug}/2.png`,
          `/project/${proj.slug}/3.png`,
        ];

  useEffect(() => {
    setCurrentImage(0);
  }, [activeProject]);

  const photos = activeProject
    ? getGalleryPhotos(activeProject)
    : [];

  const handlePrev = () => {
    if (currentImage > 0) {
      setCurrentImage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentImage < photos.length - 1) {
      setCurrentImage((prev) => prev + 1);
    }
  };

  return (
    <section
      id="projects"
      className="scroll-mt-28 border-t border-neutral-200 px-5 pt-20 sm:px-6 md:scroll-mt-32 md:pt-24"
    >
      {/* HEADER */}
      <header className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.35em] text-neutral-500 uppercase">
              {p.eyebrow}
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight text-neutral-950 md:text-5xl">
              {p.title}
            </h2>

            <div className="mt-4 h-1 w-14 rounded-full bg-neutral-950" />
          </div>

          {/* <p className="text-sm leading-relaxed text-neutral-600 md:text-base">
            {p.intro}
          </p> */}
        </div>
      </header>

      {/* PROJECT GRID */}
      <div className="mx-auto mt-14 max-w-6xl pb-20 md:mt-16 md:pb-24">
        {projects.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((proj) => (
              <button
                key={proj.slug}
                type="button"
                onClick={() => setActiveProject(proj)}
                className="group text-left"
              >
                <article className="overflow-hidden rounded-[28px] border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                  
                  {/* IMAGE */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                    <img
                      src={getImageSrc(proj)}
                      alt={proj.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-neutral-950">
                          {proj.title}
                        </h3>

                        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-600">
                          {proj.description}
                        </p>
                      </div>

                      <span className="shrink-0 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
                        {proj.period}
                      </span>
                    </div>

                    {/* STACK */}
                    {proj.stack?.length ? (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {proj.stack.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-700"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-8 md:p-10">
            <p className="text-xs font-semibold tracking-[0.22em] text-neutral-500 uppercase">
              {p.emptyKicker}
            </p>

            <h3 className="mt-3 text-xl font-semibold tracking-tight text-neutral-950">
              {p.emptyTitle}
            </h3>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 md:text-base">
              {p.emptyBody}
            </p>
          </div>
        )}
      </div>

      {/* MODAL */}
      {activeProject ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          
          {/* BACKDROP */}
          <div
            className="absolute inset-0"
            onClick={() => setActiveProject(null)}
          />

          {/* MODAL */}
          <div className="relative z-10 w-full max-w-6xl overflow-hidden rounded-[32px] border border-neutral-200 bg-white shadow-[0_40px_120px_-24px_rgba(0,0,0,0.35)]">
            
            {/* CLOSE */}
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              className="absolute right-5 top-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 transition hover:bg-neutral-100"
            >
              <HiOutlineX className="h-5 w-5" />
            </button>

            <div className="grid max-h-[90vh] overflow-y-auto lg:grid-cols-[1.15fr_0.85fr]">
              
              {/* LEFT */}
              <div className="p-6 md:p-8 lg:p-10">
                
                {/* TITLE */}
                <div className="max-w-2xl">
                  <p className="text-[11px] font-semibold tracking-[0.35em] text-neutral-500 uppercase">
                    {p.eyebrow}
                  </p>

                  <h3 className="mt-4 text-3xl font-bold tracking-tight text-neutral-950 md:text-4xl">
                    {activeProject.title}
                  </h3>

                  <p className="mt-5 text-sm leading-relaxed text-neutral-600 md:text-base">
                    {activeProject.detail ??
                      activeProject.description}
                  </p>
                </div>

                {/* GALLERY */}
                <div className="mt-10">
                  
                  {/* MAIN IMAGE */}
                  <div className="relative overflow-hidden rounded-[28px] border border-neutral-200 bg-neutral-100">
                    
                    <img
                      src={photos[currentImage]}
                      alt={`${activeProject.title} screenshot ${
                        currentImage + 1
                      }`}
                      className="h-[320px] w-full object-cover md:h-[420px]"
                      loading="lazy"
                    />

                    {/* PREV */}
                    {photos.length > 1 && (
                      <button
                        type="button"
                        onClick={handlePrev}
                        disabled={currentImage === 0}
                        className="absolute left-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-lg backdrop-blur transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <HiOutlineChevronLeft className="h-5 w-5" />
                      </button>
                    )}

                    {/* NEXT */}
                    {photos.length > 1 && (
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={currentImage === photos.length - 1}
                        className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-lg backdrop-blur transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <HiOutlineChevronRight className="h-5 w-5" />
                      </button>
                    )}

                    {/* COUNTER */}
                    <div className="absolute bottom-4 right-4 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                      {currentImage + 1} / {photos.length}
                    </div>
                  </div>

                  {/* THUMBNAILS */}
                  {photos.length > 1 && (
                    <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                      {photos.map((photo, index) => (
                        <button
                          key={photo}
                          type="button"
                          onClick={() => setCurrentImage(index)}
                          className={`overflow-hidden rounded-2xl border transition-all ${
                            currentImage === index
                              ? "border-neutral-950 ring-2 ring-neutral-950/10"
                              : "border-neutral-200 opacity-70 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={photo}
                            alt={`Thumbnail ${index + 1}`}
                            className="h-20 w-32 object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT */}
              <aside className="border-t border-neutral-200 bg-neutral-50 p-6 md:p-8 lg:border-l lg:border-t-0 lg:p-10">
                
                {/* PERIOD */}
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-neutral-500 uppercase">
                    Period
                  </p>

                  <p className="mt-3 text-base font-semibold text-neutral-950">
                    {activeProject.period}
                  </p>
                </div>

                {/* STACK */}
                {activeProject.stack?.length ? (
                  <div className="mt-10">
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-neutral-500 uppercase">
                      Tech Stack
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeProject.stack.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* LINKS */}
                {(activeProject.links?.demo ||
                  activeProject.links?.repo) && (
                  <div className="mt-10 space-y-3">
                    
                    {activeProject.links.demo ? (
                      <a
                        href={activeProject.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-neutral-950 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
                      >
                        <HiOutlineExternalLink className="h-4 w-4" />
                        {p.ctaDemo}
                      </a>
                    ) : null}

                    {activeProject.links.repo ? (
                      <a
                        href={activeProject.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-neutral-300 bg-white px-4 py-3.5 text-sm font-semibold text-neutral-950 transition hover:border-neutral-950"
                      >
                        <HiOutlineCode className="h-4 w-4" />
                        {p.ctaRepo}
                      </a>
                    ) : null}
                  </div>
                )}

                {/* EXTRA INFO */}
                <div className="mt-12 rounded-3xl border border-neutral-200 bg-white p-5">
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-neutral-500 uppercase">
                    Project Overview
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    This project focuses on delivering a clean
                    user experience, scalable architecture, and
                    modern interface implementation across
                    devices.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}