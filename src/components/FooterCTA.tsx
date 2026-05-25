import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FooterCTA() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-60 scale-105"
        >
          <source src="https://player.vimeo.com/external/517090022.hd.mp4?s=d00df73f05db2ffcc5980e0c33a9cecd0ef23826&profile_id=175" type="video/mp4" />
        </video>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="text-5xl md:text-8xl font-display font-medium text-white mb-8 leading-tight">
            READY FOR A <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-orange to-[#FF9533]">BETTER MOVE?</span>
          </h2>
          
          <p className="text-lg text-white/70 font-light font-secondary max-w-xl mx-auto mb-12">
            Experience the pinnacle of relocation services. Secure your bespoke transition plan with our elite advisory team today.
          </p>

          <button className="group relative px-10 py-5 bg-white text-black font-semibold uppercase tracking-wider text-sm overflow-hidden inline-flex items-center justify-center gap-3 rounded-full hover:scale-105 transition-transform duration-300">
            <span className="relative z-10">Get Free Relocation Plan</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-luxury-orange transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
          </button>
        </motion.div>
      </div>

      {/* Footer minimal credits */}
      <div className="absolute bottom-6 left-0 w-full px-6 flex justify-between items-center text-[10px] uppercase tracking-widest text-white/40 font-bold z-10">
        <span>© 2026 Agrawal Packers & Movers.</span>
        <div className="flex gap-6 hidden sm:flex">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </section>
  );
}
