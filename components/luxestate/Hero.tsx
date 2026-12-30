import Image from "next/image";
import { hero, nav } from "@/lib/luxestate";
import Tour from "./Tour";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <Image src="/luxestate/hero.webp" alt="" fill preload sizes="100vw" className="hero-bg" />

      {/* The headline sits between the landscape and the cut-out tower. */}
      <h1>
        <span className="build">Build Your</span>{" "}
        <span className="word"><span className="word-line" aria-hidden="true">Future</span><span className="word-fill">Future</span></span>
      </h1>
      <Image src="/luxestate/tower.webp" alt="Tall apartment tower above a green city at sunrise" fill preload sizes="100vw" className="hero-tower" />
      <div className="hero-shade" />

      <header className="top">
        <a href="#home" className="logo">LUXE<b>STATE</b></a>
        <nav aria-label="Main">
          {nav.map(({ label, href }, i) => <a key={href} href={href} aria-current={i === 0 ? "page" : undefined}><span>{label}</span></a>)}
        </nav>
        <div className="top-end">
          <span className="lang">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5.5 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18" /></svg>
            Eng
          </span>
          <a href="#contact" className="btn small">Sign up</a>
        </div>
      </header>

      <p className="hero-text">{hero.text}</p>
      <ul className="stats">
        {hero.stats.map((s) => <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>)}
      </ul>
      <Tour />
    </section>
  );
}
