import RootLayout from "./(homely)/layout";
import NotFound from "./(homely)/not-found";

export { metadata } from "./(homely)/layout";

/** Unmatched URLs. The project has two root layouts, so Next.js needs one 404 for both. */
export default function GlobalNotFound() {
  return <RootLayout><NotFound /></RootLayout>;
}
