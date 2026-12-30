import Link from "next/link";
import { footer } from "@/lib/content";
import { Logo, Social } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer wrap">
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/" aria-label="Homely home"><Logo /></Link>
          <p>Our vision is to make all people the best place to live for them.</p>
          <h3>Follow us</h3>
          <Social />
        </div>
        {footer.map((col) => (
          <div key={col.title}>
            <h3>{col.title}</h3>
            <ul>{col.links.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="footer-base">
        <span>© 2026 Homely. All rights reserved</span>
        <Link href="/terms">Terms &amp; Agreements</Link>
        <Link href="/privacy">Privacy Policy</Link>
      </div>
    </footer>
  );
}
