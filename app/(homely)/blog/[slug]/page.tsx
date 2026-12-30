import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleRow from "@/components/ArticleRow";
import MorphPhoto from "@/components/MorphPhoto";
import PageShell from "@/components/PageShell";
import { articles } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await find(params);
  return { title: article.title, description: article.text };
}

export default async function Page({ params }: Props) {
  const article = await find(params);
  const next = articles[(articles.indexOf(article) + 1) % articles.length];

  return (
    <PageShell className="wrap">
      <Link href="/blog" className="back">All articles</Link>
      <div className="prose article-head">
        <h1>{article.title}</h1>
        <p className="meta">{article.date}, {article.minutes} min read</p>
      </div>
      <div className="photo article-photo">
        <MorphPhoto name={`article-${article.slug}`} photo={article} sizes="90vw" preload />
      </div>
      <div className="prose">
        <p className="lead">{article.text}</p>
        {article.body.map((b) => <section key={b.text}>{b.heading && <h2>{b.heading}</h2>}<p>{b.text}</p></section>)}
      </div>
      <section className="blog others">
        <h2>Read next</h2>
        <ArticleRow article={next} meta />
      </section>
    </PageShell>
  );
}
