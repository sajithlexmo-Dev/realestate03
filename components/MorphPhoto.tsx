import Image from "next/image";
import { ViewTransition } from "react";
import type { Photo } from "@/lib/content";

/** Links with this transition type make the matching photo grow into place on the next page. */
export const OPEN = ["open"];

export default function MorphPhoto({ name, photo, sizes, preload }: { name: string; photo: Photo; sizes: string; preload?: boolean }) {
  return (
    <ViewTransition name={name} share={{ open: "morph", default: "none" }} update="morph" default="none">
      <div className="photo-mask">
        <Image src={photo.image} alt={photo.alt} fill sizes={sizes} preload={preload} />
      </div>
    </ViewTransition>
  );
}
