"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { contact, nav } from "@/lib/content";
import { Logo } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const close = () => setOpen(false);
  return (
    <header className={`header ${open ? "open" : ""}`} onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap header-row">
        <Link href="/" aria-label="Homely home" onClick={close}><Logo /></Link>
        <nav id="menu" aria-label="Main">
          {nav.map(({ label, href }) => (
            <Link key={href} href={href} onClick={close} aria-current={path === href ? "page" : href !== "/" && path.startsWith(`${href}/`) ? "true" : undefined}>{label}</Link>
          ))}
        </nav>
        <a href={contact.phoneHref} className="btn call">Call us</a>
        <button className="menu-toggle" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
