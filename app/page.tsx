import Banner from "@/components/Banner";
import Pricing from "@/components/Pricing";
import HowItWorks from "@/components/HowItWorks";
import GetStarted from "@/components/GetStarted";
import Features from "@/components/Features";
import LatestTutions from "@/components/LatestTutions";

export default function Page() {
  return (
    <div className="relative">
      <Banner />
      <LatestTutions/>
      <Pricing/>
      <HowItWorks/>
      <Features/>
      <GetStarted/>
    </div>
  );
}
