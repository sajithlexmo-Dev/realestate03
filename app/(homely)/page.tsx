import Image from "next/image";
import Link from "next/link";
import ArticleRow from "@/components/ArticleRow";
import GetStarted from "@/components/GetStarted";
import { ArrowBadge } from "@/components/Icons";
import Lines from "@/components/Lines";
import Listings from "@/components/Listings";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { articles, claim } from "@/lib/content";

export default function Page() {
  return (
    <PageShell>
      <Listings />

      <section className="claim wrap">
        <Reveal className="photo claim-photo">
          <div className="photo-mask">
            <Image src={claim.image} alt={claim.alt} fill sizes="(max-width: 760px) 90vw, 42vw" className="drift" />
          </div>
        </Reveal>
        <Reveal className="copy">
          <h2 className="lines"><Lines lines={claim.title} /></h2>
          <p className="rise">{claim.text}</p>
          <Link href="/about" className="btn rise">Learn More <ArrowBadge /></Link>
        </Reveal>
      </section>

      <section className="blog wrap">
        <Reveal><h2 className="lines"><Lines lines={["Blog Articles"]} /></h2></Reveal>
        {articles.slice(0, 2).map((a) => <ArticleRow key={a.slug} article={a} />)}
      </section>

      <GetStarted />
    </PageShell>
  );
}
