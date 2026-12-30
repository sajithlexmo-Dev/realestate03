"use client";

import Image from "next/image";
import { useState } from "react";
import type { Property } from "@/lib/content";
import MorphPhoto from "./MorphPhoto";

export default function Gallery({ home }: { home: Property }) {
  const photos = [{ image: home.image, alt: home.alt }, ...home.gallery];
  const [current, setCurrent] = useState(0);
  return (
    <div className="gallery">
      <div className="photo gallery-main">
        <MorphPhoto name={`home-${home.slug}`} photo={photos[0]} sizes="(max-width: 760px) 90vw, 75vw" preload />
        {photos.slice(1).map((p, i) => (
          <div key={p.image} className={`gallery-layer ${current === i + 1 ? "on" : ""}`} aria-hidden={current !== i + 1}>
            <Image src={p.image} alt={p.alt} fill sizes="(max-width: 760px) 90vw, 75vw" />
          </div>
        ))}
      </div>
      <div className="thumbs">
        {photos.map((p, i) => (
          <button key={p.image} aria-label={`Show photo ${i + 1}: ${p.alt}`} aria-pressed={current === i} onClick={() => setCurrent(i)}>
            <Image src={p.image} alt="" fill sizes="(max-width: 760px) 22vw, 18vw" />
          </button>
        ))}
      </div>
    </div>
  );
}
