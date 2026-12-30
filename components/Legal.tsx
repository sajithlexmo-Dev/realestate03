import PageShell from "./PageShell";

export default function Legal({ title, sections }: { title: string; sections: { id: string; heading: string; text: string }[] }) {
  return (
    <PageShell className="wrap prose legal">
      <h1>{title}</h1>
      <p className="lead">Placeholder text. Replace it with wording checked by your own adviser.</p>
      {sections.map((s) => <section key={s.id} id={s.id}><h2>{s.heading}</h2><p>{s.text}</p></section>)}
    </PageShell>
  );
}
