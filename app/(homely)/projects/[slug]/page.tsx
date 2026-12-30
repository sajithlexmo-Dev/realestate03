import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { ArrowBadge } from "@/components/Icons";
import PageShell from "@/components/PageShell";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => properties.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return properties.find((p) => p.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const home = await find(params);
  return { title: home.name, description: home.story[0] };
}

export default async function Page({ params }: Props) {
  const home = await find(params);
  const at = properties.indexOf(home);
  const others = [1, 2, 3].map((n) => properties[(at + n) % properties.length]);

  return (
    <PageShell className="wrap">
      <Link href="/projects" className="back">All homes</Link>
      <div className="detail-head">
        <div><h1>{home.name}</h1><p>{home.type} in {home.place}</p></div>
        <p className="detail-price">$ {home.price.toLocaleString("en-US")}</p>
      </div>
      <Gallery home={home} />
      <div className="detail-body">
        <div>
          <h2>About this home</h2>
          {home.story.map((t) => <p key={t}>{t}</p>)}
          <ul className="features">{home.features.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
        <aside>
          <dl>
            <div><dt>Bedrooms</dt><dd>{home.beds}</dd></div>
            <div><dt>Bathrooms</dt><dd>{home.baths}</dd></div>
            <div><dt>Living area</dt><dd>{home.area} m²</dd></div>
          </dl>
          <Link href={`/contact?home=${home.slug}`} className="btn">Arrange a viewing <ArrowBadge /></Link>
        </aside>
      </div>
      <section className="others">
        <h2>More homes</h2>
        <div className="grid">{others.map((p, i) => <PropertyCard key={p.slug} home={p} facts delay={i * 110} />)}</div>
      </section>
    </PageShell>
  );
}
