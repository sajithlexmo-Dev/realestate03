import type { Metadata } from "next";
import Lines from "@/components/Lines";
import PageShell from "@/components/PageShell";
import ProjectBrowser from "@/components/ProjectBrowser";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Projects", description: "Browse every home on Homely by type and price." };

export default function Page() {
  return (
    <PageShell className="wrap">
      <Reveal className="page-head">
        <h1 className="lines"><Lines lines={["Homes worth", "coming back to"]} /></h1>
        <p className="rise">Every home here has been visited by our team. Filter by type, or sort by price.</p>
      </Reveal>
      <ProjectBrowser />
    </PageShell>
  );
}
