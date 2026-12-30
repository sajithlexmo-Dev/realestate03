import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GetStarted from "@/components/GetStarted";
import { ArrowBadge } from "@/components/Icons";
import Lines from "@/components/Lines";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { about } from "@/lib/content";

export const metadata: Metadata = { title: "About", description: about.text };

export default function Page() {
  return (
    <PageShell>
      <section className="hero about-hero">
        <Reveal className="photo hero-photo from-left">
          <div className="photo-mask">
            <Image src={about.image} alt={about.alt} fill preload sizes="(max-width: 760px) 100vw, 55vw" className="drift" />
          </div>
        </Reveal>
        <Reveal className="copy">
          <h1 className="lines"><Lines lines={about.title} /></h1>
          <p className="rise">{about.text}</p>
          <Link href="/projects" className="btn rise">See our homes <ArrowBadge /></Link>
        </Reveal>
      </section>

      <section id="how-we-work" className="wrap steps">
        <Reveal><h2 className="lines"><Lines lines={["How we work"]} /></h2></Reveal>
        <ol>
          {about.steps.map((s, i) => (
            <li key={s.title}><Reveal delay={i * 110}><div className="rise"><h3>{s.title}</h3><p>{s.text}</p></div></Reveal></li>
          ))}
        </ol>
      </section>

      <section className="claim wrap">
        <Reveal className="copy">
          <h2 className="rise">{about.story.title}</h2>
          {about.story.text.map((t) => <p key={t} className="rise">{t}</p>)}
        </Reveal>
        <Reveal className="photo claim-photo">
          <div className="photo-mask">
            <Image src={about.story.image} alt={about.story.alt} fill sizes="(max-width: 760px) 90vw, 42vw" className="drift" />
          </div>
        </Reveal>
      </section>

      <section className="wrap promises">
        {about.promises.map((p) => <div key={p.id} id={p.id}><h2>{p.title}</h2><p>{p.text}</p></div>)}
      </section>

      <GetStarted />
    </PageShell>
  );
}
