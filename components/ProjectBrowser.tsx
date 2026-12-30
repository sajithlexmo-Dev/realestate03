"use client";

import { startTransition, useState } from "react";
import { properties } from "@/lib/content";
import PropertyCard from "./PropertyCard";

const types = ["All", "Cabin", "House", "Villa"] as const;
const label = { All: "All homes", Cabin: "Cabins", House: "Houses", Villa: "Villas" };

export default function ProjectBrowser() {
  const [type, setType] = useState<(typeof types)[number]>("All");
  const [sort, setSort] = useState("featured");

  const shown = properties.filter((p) => type === "All" || p.type === type);
  if (sort !== "featured") shown.sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));

  // startTransition lets the cards glide to their new places.
  return (
    <>
      <div className="filters">
        <div role="group" aria-label="Type of home">
          {types.map((t) => <button key={t} aria-pressed={t === type} onClick={() => startTransition(() => setType(t))}>{label[t]}</button>)}
        </div>
        <label>Sort by
          <select value={sort} onChange={(e) => { const v = e.target.value; startTransition(() => setSort(v)); }}>
            <option value="featured">Featured</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
          </select>
        </label>
      </div>
      <p className="sr-only" role="status">{shown.length} homes shown</p>
      <div className="grid">
        {shown.map((p, i) => <PropertyCard key={p.slug} home={p} facts delay={(i % 3) * 110} />)}
      </div>
    </>
  );
}
