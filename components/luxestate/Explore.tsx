"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { homes, kinds, type Home } from "@/lib/luxestate";
import Reveal from "../Reveal";

const none = { type: "", price: "", place: "", beds: "" };
const unique = (key: "type" | "place") => [...new Set(homes.map((h) => h[key]))];
const TRAVELLER = homes[1].name;

/** Search panel and house grid. They share the filters, so they live together. */
export default function Explore() {
  const [draft, setDraft] = useState(none);
  const [query, setQuery] = useState(none);
  const [kind, setKind] = useState("");
  const section = useRef<HTMLElement>(null);

  const shown = homes.filter((h) =>
    (!query.type || h.type === query.type) && (!query.price || h.price <= +query.price) &&
    (!query.place || h.place === query.place) && (!query.beds || h.beds >= +query.beds) && (!kind || h.kind === kind));
  const filtered = shown.length !== homes.length;

  // The second house starts beside the heading and travels down into its card as you scroll.
  useEffect(() => {
    const el = section.current;
    const photo = el?.querySelector<HTMLElement>("[data-traveller]");
    const wide = matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)");
    if (!el || !photo) return;
    let frame = 0;
    const place = () => {
      frame = 0;
      if (!wide.matches || filtered) { photo.style.transform = photo.style.clipPath = ""; return; }
      const box = el.getBoundingClientRect();
      const home = (photo.parentElement as HTMLElement).getBoundingClientRect().top - box.top;
      const head = el.querySelector(".head")!.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (0.74 - head.top / innerHeight) / 0.52));
      const left = 1 - t * t * (3 - 2 * t);
      photo.style.transform = `translateY(${-(home - (head.top - box.top)) * left}px)`;
      photo.style.clipPath = `inset(0 0 ${24 * left}% 0 round 1.6vw)`;
    };
    const queue = () => { frame ||= requestAnimationFrame(place); };
    place();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", queue); removeEventListener("resize", queue); };
  }, [filtered]);

  const field = (key: keyof typeof none, label: string, any: string, options: [string, string][]) => (
    <label>{label}
      <select value={draft[key]} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}>
        <option value="">{any}</option>
        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
    </label>
  );

  return (
    <>
      <section id="search" className="wrap search">
        <Reveal className="head">
          <h2>Your Primary Home Might{" "}<br />Begin to Feel Left Out.</h2>
          <p>Each listing offers unique features, exceptional quality, and prime locations.</p>
        </Reveal>
        <Reveal>
          <form className="panel" role="search" onSubmit={(e) => { e.preventDefault(); setQuery(draft); document.querySelector<HTMLAnchorElement>("#to-homes")?.click(); }}>
            <h3>Find the best place</h3>
            <div className="fields">
              {field("type", "Looking for", "Any", unique("type").map((v) => [v, v]))}
              {field("price", "Price", "Any", [200000, 300000, 400000, 600000].map((v) => [`${v}`, `Up to $${v.toLocaleString("en-US")}`]))}
              {field("place", "Locations", "Any", unique("place").map((v) => [v, v]))}
              {field("beds", "Bedrooms", "Any", [2, 3, 4, 5].map((v) => [`${v}`, `${v}+ beds`]))}
            </div>
            <div className="panel-foot">
              <div role="group" aria-label="Filter by kind"><b>Filter:</b>
                {kinds.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(kind === k ? "" : k)}>{k}</button>)}
              </div>
              <button className="btn">Search Properties</button>
            </div>
          </form>
          {/* Smooth scrolling handles anchor clicks, so search reuses one. */}
          <a id="to-homes" href="#properties" hidden>Results</a>
        </Reveal>
      </section>

      <section id="properties" className="wrap" ref={section}>
        <Reveal className="head">
          <h2>Explore our{" "}<br />Premier Houses</h2>
          <p>Each listing offers unique features, exceptional quality, and prime locations, ensuring an exclusive living experience.</p>
        </Reveal>
        <p className="results" role="status">
          {filtered && <>{shown.length ? `${shown.length} of ${homes.length} homes match.` : "No homes match those filters."} <button onClick={() => { setDraft(none); setQuery(none); setKind(""); }}>Show all homes</button></>}
        </p>
        <ul className="homes">
          {shown.map((h) => <li key={h.name}><HomeCard home={h} /></li>)}
        </ul>
      </section>
    </>
  );
}

function HomeCard({ home }: { home: Home }) {
  return (
    <div className="home">
      <div className="home-slot">
        <div className="home-photo" data-traveller={home.name === TRAVELLER ? "" : undefined}>
          <Image src={home.image} alt={home.alt} fill sizes="(max-width: 900px) 90vw, 26vw" />
        </div>
      </div>
      <div className="home-info">
        <div><h3>{home.name}</h3><p>{home.line}</p></div>
        <strong>${home.price.toLocaleString("en-US")}</strong>
      </div>
      <ul className="facts">
        <li>{home.area} m²</li><li>{home.beds} beds</li><li>{home.baths} {home.baths > 1 ? "baths" : "bath"}</li><li>{home.type}</li>
      </ul>
    </div>
  );
}
