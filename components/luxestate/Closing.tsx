import Image from "next/image";
import { footer } from "@/lib/luxestate";
import Reveal from "../Reveal";
import Signup from "./Signup";

/** The call to action tucks behind the treeline, and the balcony fades into the footer. */
export default function Closing() {
  return (
    <div className="closing">
      <section className="wrap">
        <Reveal className="cta">
          <h2>Ready to Make Your Dream{" "}<br />Property a Reality?</h2>
          <p>Explore a curated selection of properties that align with your vision and goals.</p>
          <a href="#search" className="btn">Get Started</a>
        </Reveal>
      </section>
      <div className="balcony"><Image src="/luxestate/balcony-view.webp" alt="Woman on a balcony with her arms spread, looking out over the trees" width={2400} height={1088} sizes="(max-width: 900px) 200vw, 100vw" /></div>
      <footer id="contact" className="wrap footer">
        <div className="footer-cols">
          {footer.map((col) => (
            <div key={col.title}>
              <h3>{col.title}</h3>
              <ul>{col.links.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
            </div>
          ))}
          <div>
            <h3>New homes by email</h3>
            <Signup />
          </div>
        </div>
        <p className="copyright">© 2026 LuxEstate. Demo site with placeholder content.</p>
        <p className="wordmark" aria-hidden="true">LUXESTATE</p>
      </footer>
    </div>
  );
}
