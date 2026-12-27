import type { Shot as ShotData } from "@/data/projects";

const WIDTHS = [640, 1280, 2080];

/** Light and dark copies of one screenshot. The hidden one is lazy, so it is never downloaded. */
export function Shot({ shot, sizes, eager, caption = true }: { shot: ShotData; sizes: string; eager?: boolean; caption?: boolean }) {
  const image = (theme: "light" | "dark", className?: string) => (
    <img
      className={className}
      src={`/shots/${shot.file}-${theme}-1280.webp`}
      srcSet={WIDTHS.map((w) => `/shots/${shot.file}-${theme}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      width={1280}
      height={800}
      alt={shot.alt}
      loading="lazy"
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
  return (
    <figure className="shot">
      <div className="frame">
        {image("light", shot.dark ? "only-light" : undefined)}
        {shot.dark && image("dark", "only-dark")}
      </div>
      {caption && shot.caption && <figcaption>{shot.caption}</figcaption>}
    </figure>
  );
}
