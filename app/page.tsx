import HeroSection from "@/components/home/HeroSection";
import CategoriesSection from "@/components/home/CategoriesSection"
import FeaturesSection from "@/components/home/FeaturesSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection/>
      <CategoriesSection/>
    </main>
  );
}