"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { homes } from "@/lib/luxestate";

/** The play button opens a looping photo tour. Swap the photos for a <video> when there is real footage. */
export default function Tour() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <div className="tour">
      <button className="tour-play" aria-label="Play the photo tour" onClick={() => { setOpen(true); dialog.current?.showModal(); }}>
        <Image src={homes[2].image} alt="" fill sizes="160px" />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M10 8.500v7l6-3.500z" /></svg>
      </button>
      <p>One Property<br />at a Time.</p>
      <dialog ref={dialog} aria-label="Photo tour" onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <div className="tour-screen">
          {open && homes.map((h, i) => <Image key={h.name} src={h.image} alt={h.alt} fill sizes="80vw" style={{ "--i": i } as CSSProperties} />)}
          <button className="btn small" autoFocus onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </dialog>
    </div>
  );
}
