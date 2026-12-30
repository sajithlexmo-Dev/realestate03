import Link from "next/link";
import type { Article } from "@/lib/content";
import MorphPhoto, { OPEN } from "./MorphPhoto";
import Reveal from "./Reveal";

export default function ArticleRow({ article, meta = false }: { article: Article; meta?: boolean }) {
  return (
    <article>
      <Reveal className="photo blog-photo">
        <MorphPhoto name={`article-${article.slug}`} photo={article} sizes="(max-width: 760px) 90vw, 28vw" />
      </Reveal>
      <Reveal className="blog-copy">
        {meta && <p className="meta rise">{article.date}, {article.minutes} min read</p>}
        <h3 className="rise"><Link href={`/blog/${article.slug}`} transitionTypes={OPEN} className="stretch">{article.title}</Link></h3>
        <p className="rise">{article.text} <span className="text-link">Read more</span></p>
      </Reveal>
    </article>
  );
}
