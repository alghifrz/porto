import type { CSSProperties } from "react";
import { marqueeSkills } from "@/lib/site";

const SEGMENT_COPIES = 12;

export function SkillMarquee() {
  const track = Array.from({ length: SEGMENT_COPIES }, (_, seg) =>
    marqueeSkills.map((label, idx) => ({
      label,
      key: `${seg}-${idx}`,
    }))
  ).flat();

  return (
    <div className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 border-y border-neutral-200 bg-white py-4">
      <div className="mask-marquee-x overflow-hidden">
        <div
          className="flex w-max shrink-0 animate-marquee items-center gap-8 md:gap-10"
          style={
            {
              "--marquee-segments": String(SEGMENT_COPIES),
            } as CSSProperties
          }
        >
          {track.map(({ label, key }) => (
            <span
              key={key}
              className="inline-flex h-7 shrink-0 items-center gap-3 whitespace-nowrap md:gap-4"
            >
              <span className="text-lg font-semibold leading-none tracking-[0.1em] text-neutral-400 uppercase">
                {label}
              </span>
              <span
                className="flex h-7 min-w-[1ch] select-none items-center justify-center ml-5 text-lg font-semibold leading-none text-neutral-400"
                aria-hidden
              >
                •
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
