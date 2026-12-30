import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./luxestate.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-poppins" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "LuxEstate | Build your future, one property at a time",
  description: "Find your dream home with LuxEstate: apartments, family houses and villas in prime locations.",
};

export default function LuxLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body>
        <noscript><style>{`.reveal, .reveal * { opacity: 1 !important; transform: none !important; }`}</style></noscript>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
