import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import { cn } from "../utils";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      
      {/* Cinematic Video Background */}
      <motion.div 
        style={{ y, scale, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60 z-10" />
        
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://player.vimeo.com/external/498335962.hd.mp4?s=d75d69cb4d50cf4f79edc3d9a3b839366e511b8f&profile_id=175" type="video/mp4" />
        </video>
      </motion.div>

      {/* Floating Elements (Background Depth) */}
      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[10%] w-64 h-64 bg-luxury-blue rounded-full blur-[120px] mix-blend-screen"
        />
        <motion.div 
          animate={{ y: [0, 20, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-luxury-orange rounded-full blur-[150px] mix-blend-screen"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-30 max-w-[1400px] mx-auto px-6 w-full flex flex-col justify-center h-full pt-32">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-white/70 uppercase tracking-[0.3em] font-medium text-xs md:text-sm mb-6 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-luxury-orange" />
              Elite Relocation Division
            </p>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="hero-text font-bold text-white tracking-tighter"
          >
            MOVE WITHOUT
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
              THE STRESS.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/70 text-lg md:text-xl font-light max-w-2xl mt-8 leading-relaxed font-secondary"
          >
            Premium relocation solutions designed for families, businesses, and individuals who expect safety, reliability, and complete peace of mind.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-6 mt-12"
          >
            <button className="group relative px-8 py-4 bg-white text-black font-semibold uppercase tracking-wider text-sm overflow-hidden flex items-center justify-center gap-3">
              <span className="relative z-10">Get Free Estimate</span>
              <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-luxury-orange transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
            </button>

            <button className="px-8 py-4 glass text-white font-semibold uppercase tracking-wider text-sm hover:bg-white/10 transition-colors flex items-center justify-center gap-3">
              <Play className="w-4 h-4" />
              Watch Showreel
            </button>
          </motion.div>
        </div>

        {/* Floating Stat Cards */}
        <div className="absolute bottom-12 right-6 lg:right-12 flex flex-col md:flex-row gap-4">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-dark p-6 w-48 animate-float"
            style={{ animationDelay: "0s" }}
          >
            <h4 className="text-3xl font-bold text-white font-display mb-1">98%</h4>
            <p className="text-[10px] uppercase tracking-widest text-white/60 font-medium">Satisfaction Rate</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="glass-dark p-6 w-48 animate-float"
            style={{ animationDelay: "2s" }}
          >
            <h4 className="text-3xl font-bold text-white font-display mb-1">5000+</h4>
            <p className="text-[10px] uppercase tracking-widest text-white/60 font-medium">Successful Moves</p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
