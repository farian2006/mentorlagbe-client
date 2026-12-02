import Banner from "@/components/Banner";
import Pricing from "@/components/Pricing";
import HowItWorks from "@/components/HowItWorks";
import GetStarted from "@/components/GetStarted";

export default function Page() {
  return (
    <div className="relative">
      <Banner />
      <Pricing/>
      <HowItWorks/>
      <GetStarted/>
    </div>
  );
}
