"use client";

import Image from "next/image";
import { useState } from "react";
import { agents, phone } from "@/lib/luxestate";

const Chevron = ({ flip }: { flip?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={flip ? "M14.500 6l-6 6 6 6" : "M9.500 6l6 6-6 6"} /></svg>
);

/** One agent is always large. The arrows hand the large size to the next card. */
export default function Agents() {
  const [active, setActive] = useState(1);
  const move = (by: number) => setActive((active + by + agents.length) % agents.length);
  return (
    <section id="agents" className="wrap">
      <div className="agents-head">
        <h2>Expert agent</h2>
        <div className="arrows">
          <button aria-label="Previous agent" onClick={() => move(-1)}><Chevron flip /></button>
          <button aria-label="Next agent" onClick={() => move(1)}><Chevron /></button>
        </div>
        <p className="sr-only" role="status">{agents[active].name} selected</p>
      </div>
      <ul className="agents">
        {agents.map((a, i) => (
          <li key={a.name} className={i === active ? "on" : ""}>
            <div className="agent">
              <div className="agent-photo"><Image src={a.image} alt={`Portrait of ${a.name}`} fill sizes="(max-width: 900px) 90vw, 34vw" style={{ objectPosition: a.focus }} /></div>
              <div className="agent-row"><h3>{a.name}</h3><small>{a.rating}.0 ({a.reviews} reviews)</small></div>
              <p>Real estate agent</p>
              <div className="agent-row">
                <span className="stars" role="img" aria-label={`${a.rating} out of 5 stars`}>{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= a.rating ? "full" : ""}>★</i>)}</span>
                <a href={phone.href} className="call" aria-label={`Call ${a.name}`}>
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25 11.400 11.400 0 0 0 3.600.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1z" /></svg>
                  Call now
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
