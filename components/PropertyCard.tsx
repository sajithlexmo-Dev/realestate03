import Link from "next/link";
import type { Property } from "@/lib/content";
import MorphPhoto, { OPEN } from "./MorphPhoto";
import Reveal from "./Reveal";

export default function PropertyCard({ home, delay = 0, facts = false }: { home: Property; delay?: number; facts?: boolean }) {
  return (
    <Reveal className="card" delay={delay}>
      <div className="photo card-photo">
        <MorphPhoto name={`home-${home.slug}`} photo={home} sizes="(max-width: 760px) 90vw, 30vw" />
      </div>
      <div className="rise">
        <p className="price">$ {home.price.toLocaleString("en-US")}</p>
        <h3><Link href={`/projects/${home.slug}`} transitionTypes={OPEN} className="stretch">{home.name}</Link></h3>
        <p>{facts ? `${home.type} in ${home.place}. ${home.beds} beds, ${home.baths} ${home.baths > 1 ? "baths" : "bath"}, ${home.area}\u00a0m²` : home.text}</p>
      </div>
    </Reveal>
  );
}
