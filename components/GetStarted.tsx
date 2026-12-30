"use client";

import { useState } from "react";
import Reveal from "./Reveal";

export default function GetStarted() {
  const [step, setStep] = useState<"idle" | "form" | "done">("idle");
  return (
    <section className="wrap">
      <Reveal className="cta">
        <div className="cta-panel">
          <h2>Get started with homely</h2>
          <p>Subscribe and find super attractive price quotes from us. Find your residence soon.</p>
          <div className="cta-action" aria-live="polite">
            {step === "idle" && <button className="btn light" onClick={() => setStep("form")}>Get started</button>}
            {step === "form" && (
              // Demo only: connect this to a mailing list or CRM. Nothing is sent.
              <form onSubmit={(e) => { e.preventDefault(); setStep("done"); }}>
                <input type="email" required autoFocus autoComplete="email" aria-label="Email address" placeholder="Email address" />
                <button className="btn light">Subscribe</button>
              </form>
            )}
            {step === "done" && <p className="cta-done">Thanks! This is a demo form, so no email was sent.</p>}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
