import Hero from "@/components/home/Hero";
import FeaturedCollection from "@/components/home/FeaturedCollection";
import AboutSection from "@/components/home/AboutSection";
import LatestProducts from "@/components/home/LatestProducts";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <FeaturedCollection />
      <AboutSection />
      <LatestProducts />
    </div>
  );
}
