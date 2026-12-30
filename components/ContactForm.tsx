"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { properties } from "@/lib/content";

export default function ContactForm() {
  const home = properties.find((p) => p.slug === useSearchParams().get("home"));
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="form-done" role="status">
        <h2>Thank you!</h2>
        <p>This is a demo form, so your message was not sent.</p>
        <button className="btn" onClick={() => setSent(false)}>Write another message</button>
      </div>
    );
  }
  return (
    // Demo only: connect this to an email service or CRM. Nothing is sent.
    <form className="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <label>Name<input name="name" autoComplete="name" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label className="wide">How can we help?
        <select name="topic" defaultValue={home ? home.slug : "find"}>
          <option value="find">Find me a home</option>
          <option value="sell">Sell my home</option>
          <option value="other">Something else</option>
          <optgroup label="Arrange a viewing">
            {properties.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
          </optgroup>
        </select>
      </label>
      <label className="wide">Message
        <textarea name="message" rows={5} required defaultValue={home ? `I would like to arrange a viewing of ${home.name}.` : ""} />
      </label>
      <button className="btn">Send message</button>
    </form>
  );
}
