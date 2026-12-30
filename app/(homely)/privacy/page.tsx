import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { legalPages } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return <Legal {...legalPages.privacy} />;
}
