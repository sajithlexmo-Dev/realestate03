import Link from "next/link";
import PageShell from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell className="wrap prose legal">
      <h1>We can’t find that page</h1>
      <p className="lead">It may have moved, or the home may no longer be listed.</p>
      <Link href="/projects" className="btn">See all homes</Link>
    </PageShell>
  );
}
