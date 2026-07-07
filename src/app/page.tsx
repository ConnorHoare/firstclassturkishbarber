import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Booking from "@/components/Booking";
import Gallery from "@/components/Gallery";
import Team from "@/components/Team";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative mx-auto max-w-[1280px]">
      <Header />
      <Hero />
      <Marquee />
      <Services />
      <Booking />
      <Gallery />
      <Team />
      <Reviews />
      <Visit />
      <Footer />
    </div>
  );
}
