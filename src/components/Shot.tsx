import Image from "next/image";
import type { Shot as ShotData } from "@/data/projects";

export function Shot({ shot, address, priority }: { shot: ShotData; address?: string; priority?: boolean }) {
  const common = { alt: shot.alt, sizes: "(max-width: 1100px) 100vw, 1040px", preload: priority };
  return (
    <figure className="shot">
      <div className="window">
        {address && <div className="window-bar" aria-hidden="true">{address}</div>}
        <Image {...common} src={shot.src} className={shot.dark ? "only-light" : undefined} />
        {shot.dark && <Image {...common} src={shot.dark} className="only-dark" />}
      </div>
      {shot.caption && <figcaption>{shot.caption}</figcaption>}
    </figure>
  );
}
