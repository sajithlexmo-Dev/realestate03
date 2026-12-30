"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { hero, properties } from "@/lib/content";
import { Arrow, ArrowBadge } from "./Icons";
import Lines from "./Lines";
import PropertyCard from "./PropertyCard";
import Reveal from "./Reveal";

/** Hero search and the property carousel share the search term, so they live together. */
export default function Listings() {
  const [term, setTerm] = useState("");
  const [query, setQuery] = useState("");
  const [edge, setEdge] = useState({ start: true, end: false });
  const track = useRef<HTMLUListElement>(null);

  const shown = properties.filter((p) => `${p.name} ${p.place}`.toLowerCase().includes(query));

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [query, measure]);

  const step = (dir: number) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + parseFloat(getComputedStyle(el).columnGap)), behavior: "smooth" });
  };

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(term.trim().toLowerCase());
    document.querySelector<HTMLAnchorElement>("#to-projects")?.click();
  };

  return (
    <>
      <section id="home" className="hero">
        <Reveal className="copy">
          <h1 className="lines">
            <Lines lines={hero.title} />
          </h1>
          <p className="rise">{hero.text}</p>
          <form className="search rise" role="search" onSubmit={search}>
            <button className="btn">Search <ArrowBadge /></button>
            <input type="search" value={term} onChange={(e) => setTerm(e.target.value)} aria-label="Search by name or place" placeholder="Name or place" />
          </form>
          {/* Smooth scrolling handles anchor clicks, so search reuses one. */}
          <a id="to-projects" href="#projects" hidden>Results</a>
        </Reveal>
        <Reveal className="photo hero-photo">
          <div className="photo-mask">
            <Image src={hero.image} alt={hero.alt} fill preload fetchPriority="high" sizes="(max-width: 760px) 100vw, 62vw" className="drift" />
          </div>
        </Reveal>
      </section>

      <section id="projects" className="projects">
        <div className="wrap projects-head">
          <Reveal><h2 className="lines"><span><span>Popular Properties</span></span></h2></Reveal>
          <div className="arrows">
            <button aria-label="Previous properties" disabled={edge.start} onClick={() => step(-1)}><Arrow /></button>
            <button aria-label="Next properties" disabled={edge.end} onClick={() => step(1)}><Arrow /></button>
          </div>
        </div>
        <p className="wrap results" role="status">
          {query && (shown.length ? `${shown.length} of ${properties.length} homes match “${query}”. ` : `No homes match “${query}”. `)}
          {query && <button onClick={() => { setTerm(""); setQuery(""); }}>Show all homes</button>}
        </p>
        <ul className="track" ref={track} onScroll={measure} tabIndex={0} aria-label="Popular properties">
          {shown.map((p, i) => (
            <li key={p.slug}><PropertyCard home={p} delay={Math.min(i, 3) * 110} /></li>
          ))}
        </ul>
        <p className="wrap see-all"><Link href="/projects" className="text-link">See all homes</Link></p>
      </section>
    </>
  );
}
