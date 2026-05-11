import { useState } from "react";
import { site, socials, uiCopy } from "@/lib/site";

export function ContactSection() {
  const c = uiCopy.contact;
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      id="contact"
      className="scroll-mt-28 border-t border-neutral-200 px-5 pt-20 sm:px-6 md:scroll-mt-32 md:pt-24"
    >
      <div className="mx-auto max-w-6xl">
        <section className="pb-12">
        <p className="text-xs font-semibold tracking-[0.25em] text-neutral-500 uppercase">
          {c.eyebrow}
        </p>
        <h2 className="mt-4 text-4xl font-bold tracking-tight text-neutral-950 md:text-5xl">
          {c.title}
        </h2>
        {/* <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)] md:text-base">
          {c.intro}
        </p> */}
      </section>

      <section className="grid gap-10 pb-16 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--surface)] to-transparent p-8 md:p-10">
          <h3 className="text-xl font-semibold tracking-tight">{c.formTitle}</h3>
          <p className="mt-3 text-sm text-[var(--muted)]">{c.formHint}</p>
          <form
            className="mt-8 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const fd = new FormData(form);
              const subject = String(fd.get("subject") ?? "").trim();
              const body = String(fd.get("body") ?? "").trim();
              const q = new URLSearchParams({
                subject: subject || c.mailtoDefaultSubject,
                body,
              });
              window.location.href = `mailto:${site.email}?${q.toString()}`;
            }}
          >
            <div>
              <label
                htmlFor="contact-subject"
                className="text-xs font-medium tracking-wide text-[var(--muted-2)] uppercase"
              >
                {c.labels.subject}
              </label>
              <input
                id="contact-subject"
                name="subject"
                placeholder={c.placeholders.subject}
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-foreground outline-none ring-neutral-950/15 placeholder:text-neutral-400 focus:border-neutral-950 focus:ring-2"
              />
            </div>
            <div>
              <label
                htmlFor="contact-body"
                className="text-xs font-medium tracking-wide text-[var(--muted-2)] uppercase"
              >
                {c.labels.message}
              </label>
              <textarea
                id="contact-body"
                name="body"
                rows={5}
                placeholder={c.placeholders.message}
                className="mt-2 w-full resize-y rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-foreground outline-none ring-neutral-950/15 placeholder:text-neutral-400 focus:border-neutral-950 focus:ring-2"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              {c.submitButton}
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted-2)] uppercase">
              {c.sidebarHeadings.email}
            </p>
            <button
              type="button"
              onClick={copyEmail}
              className="mt-4 w-full rounded-2xl border border-neutral-200 bg-white px-4 py-4 text-left transition-colors hover:border-neutral-950"
            >
              <span className="block text-sm font-medium text-foreground">
                {site.email}
              </span>
              <span className="mt-1 block text-xs text-[var(--muted)]">
                {copied ? c.copiedEmail : c.copyEmailHint}
              </span>
            </button>
          </div>

          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted-2)] uppercase">
              {c.sidebarHeadings.location}
            </p>
            <p className="mt-4 text-sm font-medium text-foreground">
              {site.location}
            </p>
            {site.phoneWa ? (
              <a
                href={`https://wa.me/${site.phoneWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex rounded-full border border-neutral-300 px-5 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:border-neutral-950"
              >
                {c.whatsappCta}
              </a>
            ) : null}
          </div>

          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--muted-2)] uppercase">
              {c.sidebarHeadings.social}
            </p>
            <ul className="mt-4 space-y-3">
              {socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--muted)] transition-colors hover:text-neutral-950"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}

