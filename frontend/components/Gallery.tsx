"use client";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import type { Project } from "@/lib/projects";

export default function Gallery({ shots }: { shots: NonNullable<Project["gallery"]> }) {
  const [index, select] = useState(0);
  const shot = shots[index];
  const mobile = shot.src.endsWith("-phone");
  const src = "/projects/" + shot.src;
  return (
    <figure className="gallery">
      <div className="row">
        <div role="group" aria-label="Application screenshots" className="filters">
          {shots.map((entry, i) => (
            <button key={entry.src} aria-pressed={i === index} onClick={() => select(i)}>
              {entry.name}
            </button>
          ))}
        </div>
        <a
          href={src + ".webp"}
          target="_blank"
          rel="noreferrer"
          aria-label={"Full size " + shot.name + " screenshot in new tab"}
        >
          Full size <Maximize2 size={16} />
        </a>
      </div>
      <div className="mount">
        <img
          key={src}
          src={src + ".webp"}
          alt={shot.alt}
          srcSet={mobile ? undefined : src + "-small.webp 770w, " + src + ".webp 1440w"}
          sizes={mobile ? undefined : "(max-width: 960px) 88vw, 940px"}
        />
      </div>
      <figcaption aria-live="polite">
        <span className="mono">Sample data / {shot.name}</span>
        {shot.caption}
      </figcaption>
      <noscript>
        {shots.slice(1).map((s) => (
          <a key={s.src} href={"/projects/" + s.src + ".webp"}>
            {s.name}
          </a>
        ))}
      </noscript>
    </figure>
  );
}
