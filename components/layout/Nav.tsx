import { useCallback, useEffect, useRef, useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { navItems, site, uiCopy } from "@/lib/site";

type SectionId = (typeof navItems)[number]["id"];

export function Nav() {
  const [activeId, setActiveId] = useState<SectionId>("home");
  /** Hindari race saat klik menu + smooth scroll: jangan timpa `activeId` sebentar. */
  const ignoreScrollUntilRef = useRef(0);

  const updateActiveFromScroll = useCallback(() => {
    if (Date.now() < ignoreScrollUntilRef.current) return;
    const header = document.querySelector("header");
    const navH = header?.getBoundingClientRect().height ?? 0;
    /** Garis “baca” tepat di bawah nav: section yang baris atasnya ≤ ini dianggap sudah lewat. */
    const lineY = navH + 8;

    let current: SectionId = navItems[0].id;
    for (const { id } of navItems) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= lineY) {
        current = id;
      }
    }

    const { scrollY, innerHeight } = window;
    const maxScroll = document.documentElement.scrollHeight - innerHeight;
    if (maxScroll > 0 && scrollY >= maxScroll - 2) {
      current = navItems[navItems.length - 1]!.id;
    }

    setActiveId(current);
  }, []);

  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const fromHash = () => {
      const raw = window.location.hash.replace(/^#/, "");
      if (raw && navItems.some((n) => n.id === raw)) {
        setActiveId(raw as SectionId);
        return;
      }
      if (!raw) {
        requestAnimationFrame(updateActiveFromScroll);
      }
    };

    let raf = 0;
    const onScrollOrResize = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        raf = 0;
        updateActiveFromScroll();
      });
    };

    fromHash();
    updateActiveFromScroll();

    window.addEventListener("hashchange", fromHash);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", fromHash);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [updateActiveFromScroll]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--background)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:h-[4.25rem] sm:px-6">
        <a
          href="#home"
          onClick={() => {
            ignoreScrollUntilRef.current = Date.now() + 700;
            setActiveId("home");
          }}
          className="text-lg font-bold tracking-tight text-[var(--foreground)]"
        >
          {site.shortName}
        </a>
        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  ignoreScrollUntilRef.current = Date.now() + 700;
                  setActiveId(item.id);
                }}
                className={`relative pb-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "text-[var(--foreground)] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-neutral-950"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition hover:bg-[var(--surface)] md:hidden"
            aria-label="Open navigation menu"
          >
            <HiOutlineMenu className="h-5 w-5" />
          </button>

          <a
            href="#contact"
            onClick={() => {
              ignoreScrollUntilRef.current = Date.now() + 700;
              setActiveId("contact");
            }}
            className="hidden rounded-full bg-neutral-950 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 sm:text-sm sm:px-5 sm:py-2.5 md:inline-flex"
          >
            {uiCopy.nav.letsTalk}
          </a>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm md:hidden">
          <div
            className="absolute inset-0"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative mx-auto mt-20 w-[calc(100%-2rem)] max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-neutral-950">Menu</p>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition hover:bg-[var(--surface)]"
                aria-label="Close navigation menu"
              >
                <HiOutlineX className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-6 space-y-3">
              {navItems.map((item) => {
                const active = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => {
                      ignoreScrollUntilRef.current = Date.now() + 700;
                      setActiveId(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`block rounded-2xl px-4 py-3 text-base font-medium transition ${
                      active
                        ? "bg-neutral-950 text-white"
                        : "text-neutral-700 hover:bg-neutral-100"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => {
                  ignoreScrollUntilRef.current = Date.now() + 700;
                  setActiveId("contact");
                  setMobileMenuOpen(false);
                }}
                className="block rounded-2xl bg-neutral-950 px-4 py-3 text-center text-sm font-semibold text-white transition hover:opacity-90"
              >
                {uiCopy.nav.letsTalk}
              </a>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
