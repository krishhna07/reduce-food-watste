import { HeroSection } from "./components/HeroSection";
import { StatsSection } from "./components/StatsSection";
import { SolutionsGrid } from "./components/SolutionsGrid";
import { FoodStorageGuide } from "./components/FoodStorageGuide";
import { CommunityImpact } from "./components/CommunityImpact";
import { CallToAction } from "./components/CallToAction";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <StatsSection />
      <SolutionsGrid />
      <FoodStorageGuide />
      <CommunityImpact />
      <CallToAction />
      <Footer />
    </div>
  );
}
