import NavBar from "@/components/navbar";
import Banner from "@/components/Banner";

export default function Page() {
  return (
    <div
      className="min-h-svh"
      style={{ backgroundImage: 'url("/assests/background.png")' }}
    >
      <NavBar />
      <Banner />
    </div>
  );
}
