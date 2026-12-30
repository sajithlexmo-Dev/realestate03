import type { CSSProperties } from "react";
import { offers } from "@/lib/luxestate";
import Reveal from "../Reveal";

export default function Offer() {
  return (
    <section id="about" className="wrap">
      <Reveal className="head">
        <h2>See what we offer{" "}<br />and how it works</h2>
        <p>Each listing offers unique features, exceptional quality, and prime locations.</p>
      </Reveal>
      <Reveal className="offers">
        {offers.map((o) => (
          <div className="offer" key={o.label}>
            <p>{o.label}</p>
            <strong>{o.value}</strong>
            <div className="bars" aria-hidden="true">
              {o.bars.map((h, i) => <span key={i} style={{ height: `${h}%`, "--i": i } as CSSProperties}><i /></span>)}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
