import { useEffect } from "react";
import Lenis from "lenis";
import { Shield, Menu } from "lucide-react";

import Hero from "./components/Hero";
import HorizontalScroll from "./components/HorizontalScroll";
import BentoServices from "./components/BentoServices";
import LogisticsMap from "./components/LogisticsMap";
import TrustWall from "./components/TrustWall";
import ProcessTimeline from "./components/ProcessTimeline";
import Calculator from "./components/Calculator";
import FooterCTA from "./components/FooterCTA";

export default function App() {
  
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-white">
      {/* Luxury Minimal Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 mix-blend-difference text-white pointer-events-auto px-6 h-24 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-luxury-orange" />
          <span className="font-display font-bold text-lg tracking-wider">
            AGRAWAL <span className="font-light tracking-widest hidden sm:inline">PACKERS & MOVERS</span>
          </span>
        </div>
        
        <div className="hidden md:flex gap-8 text-[10px] font-bold tracking-[0.2em] uppercase">
          <a href="#" className="hover:text-luxury-orange transition-colors">Portfolio</a>
          <a href="#" className="hover:text-luxury-orange transition-colors">Network</a>
          <a href="#" className="hover:text-luxury-orange transition-colors">Trust</a>
        </div>

        <button className="md:hidden">
          <Menu className="w-6 h-6" />
        </button>
      </nav>

      <main>
        <Hero />
        <HorizontalScroll />
        <BentoServices />
        <LogisticsMap />
        <TrustWall />
        <ProcessTimeline />
        <Calculator />
        <FooterCTA />
      </main>
    </div>
  );
}
