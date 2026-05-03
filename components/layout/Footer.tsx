import { navItems, site, socials, uiCopy } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  const f = uiCopy.footer;

  const copyrightLine = f.copyrightTemplate
    .replace("{year}", String(year))
    .replace("{name}", site.name);

  const linkClass =
    "text-neutral-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

  return (
    <footer className="relative z-20 border-t border-neutral-800 bg-black text-neutral-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm space-y-3">
          <p className="text-xs font-semibold tracking-[0.25em] text-neutral-500 uppercase">
            {site.shortName}
          </p>
          <p className="text-lg font-medium tracking-tight text-white">
            {f.tagline}
          </p>
          <p className="text-sm text-neutral-400">{site.location}</p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          <div>
            <p className="mb-3 text-xs font-medium tracking-wide text-neutral-500 uppercase">
              {f.headings.menu}
            </p>
            <ul className="space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-medium tracking-wide text-neutral-500 uppercase">
              {f.headings.connect}
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {f.links.email}
                </a>
              </li>
              {site.phoneWa ? (
                <li>
                  <a
                    href={`https://wa.me/${site.phoneWa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {f.links.whatsapp}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="mb-3 text-xs font-medium tracking-wide text-neutral-500 uppercase">
              {f.headings.socials}
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>{copyrightLine}</span>
          <span className="hidden sm:inline">{f.techNote}</span>
        </div>
      </div>
    </footer>
  );
}
