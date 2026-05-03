import type { ReactNode } from "react";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--background)]">
      <div className="pointer-events-none fixed inset-0 bg-dot-grid opacity-70" />
      <div
        className="pointer-events-none fixed -left-32 top-[22%] hidden h-[min(380px,45vw)] w-[min(380px,45vw)] rounded-full decor-ring-left md:block"
        aria-hidden
      />
      <div
        className="pointer-events-none fixed -right-28 bottom-[18%] hidden h-[min(320px,40vw)] w-[min(320px,40vw)] rounded-full decor-ring-right md:block"
        aria-hidden
      />
      <Nav />
      <main className="relative mx-auto max-w-6xl">
        {children}
      </main>
      <Footer />
    </div>
  );
}
