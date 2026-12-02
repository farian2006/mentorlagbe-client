import Banner from "@/components/Banner";
import Pricing from "@/components/Pricing";
import HowItWorks from "@/components/HowItWorks";
import GetStarted from "@/components/GetStarted";
import Features from "@/components/Features";

export default function Page() {
  return (
    <div className="relative">
      <Banner />
      <Pricing/>
      <HowItWorks/>
      <Features/>
      <GetStarted/>
    </div>
  );
}
