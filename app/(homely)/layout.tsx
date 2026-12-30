import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: { default: "Homely | Find your perfect home", template: "%s | Homely" },
  description: "Browse popular properties and find your perfect home with Homely.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        {/* Without JavaScript nothing would trigger the reveals, so show everything. */}
        <noscript><style>{`.reveal, .reveal * { opacity: 1 !important; transform: none !important; clip-path: none !important; }`}</style></noscript>
        <SmoothScroll />
        <div className="page">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
