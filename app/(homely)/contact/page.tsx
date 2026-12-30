import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import Lines from "@/components/Lines";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { contact, faqs } from "@/lib/content";

export const metadata: Metadata = { title: "Contact", description: "Arrange a viewing or ask us a question." };

export default function Page() {
  return (
    <PageShell className="wrap">
      <div className="contact">
        <Reveal className="copy">
          <h1 className="lines"><Lines lines={["Let’s find", "your place"]} /></h1>
          <p className="rise">Tell us what you are looking for and we will get back to you within one working day.</p>
          <dl className="rise">
            <div><dt>Phone</dt><dd><a href={contact.phoneHref}>{contact.phone}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
            <div><dt>Office</dt><dd>{contact.address}</dd></div>
            <div><dt>Open</dt><dd>{contact.hours}</dd></div>
          </dl>
        </Reveal>
        <div className="form-panel"><Suspense><ContactForm /></Suspense></div>
      </div>
      <section id="faq" className="faq">
        <h2>Common questions</h2>
        <div>{faqs.map((f) => <details key={f.q} name="faq"><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>
    </PageShell>
  );
}
