import { HeroPreloader } from "@/components/HeroPreloader";
import { HeroFanSection } from "@/components/HeroFanSection";
import { HomeBelowFold } from "@/components/HomeBelowFold";

export default function HomePage() {
  return (
    <main className="relative w-full bg-[#F7F7F5]">
      {/* Preloader: pure transform/opacity intro, replays on full load/reload, skipped on SPA nav */}
      <HeroPreloader />

      {/* Sections 1 & 2: Hero title + card fan (images/ScrollTrigger deferred until preloader finishes) */}
      <HeroFanSection />

      {/* Sections 3, 4, 5 & Footer: dynamically mounted only after preloader finishes */}
      <HomeBelowFold />
    </main>
  );
}
