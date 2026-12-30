import type { Metadata } from "next";
import Link from "next/link";
import ArticleRow from "@/components/ArticleRow";
import Lines from "@/components/Lines";
import MorphPhoto, { OPEN } from "@/components/MorphPhoto";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { articles } from "@/lib/content";

export const metadata: Metadata = { title: "Blog", description: "Advice on buying, selling and improving a home." };

export default function Page() {
  const [latest, ...rest] = articles;
  return (
    <PageShell className="wrap blog blog-index">
      <Reveal className="page-head">
        <h1 className="lines"><Lines lines={["Blog Articles"]} /></h1>
        <p className="rise">Plain advice on buying, selling and looking after a home.</p>
      </Reveal>
      <article className="latest">
        <Reveal className="photo blog-photo">
          <MorphPhoto name={`article-${latest.slug}`} photo={latest} sizes="(max-width: 760px) 90vw, 50vw" preload />
        </Reveal>
        <Reveal className="blog-copy">
          <p className="meta rise">{latest.date}, {latest.minutes} min read</p>
          <h2 className="rise"><Link href={`/blog/${latest.slug}`} transitionTypes={OPEN} className="stretch">{latest.title}</Link></h2>
          <p className="rise">{latest.text} <span className="text-link">Read more</span></p>
        </Reveal>
      </article>
      {rest.map((a) => <ArticleRow key={a.slug} article={a} meta />)}
    </PageShell>
  );
}
