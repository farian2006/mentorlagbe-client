import NavBar from "@/components/navbar";
import Banner from "@/components/Banner";
import Pricing from "@/components/Pricing";

export default function Page() {
  return (
    <div className="min-h-svh">
      <div
        className="relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/assests/background.png")' }}
      >
        <NavBar />
        <Banner />
      </div>
      <Pricing/>
    </div>
  );
}
