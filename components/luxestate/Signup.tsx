"use client";

import { useState } from "react";

export default function Signup() {
  const [done, setDone] = useState(false);
  // Demo only: connect this to a mailing list or CRM. Nothing is sent.
  return (
    <div aria-live="polite">
      {done ? <p>Thanks! This is a demo form, so no email was sent.</p> : (
        <form className="signup" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
          <input type="email" required autoComplete="email" aria-label="Email address" placeholder="Email address" />
          <button className="btn small">Sign up</button>
        </form>
      )}
    </div>
  );
}
