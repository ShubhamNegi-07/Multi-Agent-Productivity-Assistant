import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { PromptStrip } from "@/components/landing/PromptStrip";
import { BentoGrid } from "@/components/landing/BentoGrid";
import { Architecture } from "@/components/landing/Architecture";
import { Footer } from "@/components/landing/Footer";

interface LandingPageProps {
  onLaunchApp: () => void;
}

export function LandingPage({ onLaunchApp }: LandingPageProps) {
  return (
    <div id="landing-page" className="landing-bg h-dvh scroll-pt-[calc(4rem+env(safe-area-inset-top))] sm:scroll-pt-[calc(5rem+env(safe-area-inset-top))] overflow-x-hidden overflow-y-auto scrollbar-hidden">
      <Navbar onLaunchApp={onLaunchApp} />
      <Hero />
      <PromptStrip />
      <BentoGrid />
      <Architecture />
      <Footer onLaunchApp={onLaunchApp} />
    </div>
  );
}

export default LandingPage;
