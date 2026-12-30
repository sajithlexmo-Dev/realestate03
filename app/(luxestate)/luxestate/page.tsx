import Agents from "@/components/luxestate/Agents";
import Closing from "@/components/luxestate/Closing";
import Explore from "@/components/luxestate/Explore";
import Hero from "@/components/luxestate/Hero";
import Offer from "@/components/luxestate/Offer";

export default function LuxEstatePage() {
  return (
    <>
      <main>
        <Hero />
        <Explore />
        <Offer />
        <Agents />
      </main>
      <Closing />
    </>
  );
}
