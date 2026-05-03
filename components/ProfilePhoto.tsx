import Image from "next/image";
import { site } from "@/lib/site";

type ProfilePhotoProps = {
  /** Tailwind width, e.g. `w-40` */
  wClass?: string;
  /** Tailwind height, e.g. `h-52` */
  hClass?: string;
  className?: string;
  priority?: boolean;
  decorated?: boolean;
};

export function ProfilePhoto({
  wClass = "w-48",
  hClass = "h-60",
  className = "",
  priority = false,
  decorated = false,
}: ProfilePhotoProps) {
  const frame = (
    <div
      className={`relative ${hClass} ${wClass} shrink-0 overflow-hidden rounded-3xl border border-[var(--border)] bg-neutral-100 shadow-[0_20px_50px_-20px_rgba(10,10,10,0.2)] ${className}`}
    >
      <Image
        src={site.photoPath}
        alt={`${site.name}`}
        fill
        quality={92}
        priority={priority}
        loading="eager"
        className="object-cover"
        sizes="(max-width: 768px) 240px, 320px"
      />
    </div>
  );

  if (!decorated) return frame;

  return (
    <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
      <div
        className="absolute -top-5 -left-5 z-0 h-28 w-28 rounded-full bg-neutral-200/90 md:-top-8 md:-left-8 md:h-40 md:w-40"
        aria-hidden
      />
      <div
        className="absolute -right-6 -bottom-4 z-0 h-36 w-36 rounded-full border border-neutral-300 md:-right-10 md:-bottom-6 md:h-44 md:w-44"
        aria-hidden
      />
      <div className="relative z-10">{frame}</div>
    </div>
  );
}
