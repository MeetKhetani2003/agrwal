import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function LogisticsMap() {
  return (
    <section className="py-32 bg-[#0A0A0A] text-white relative overflow-hidden">
      
      {/* Background Depth Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-luxury-orange/50 to-transparent opacity-50" />
        <div className="absolute bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-luxury-blue/50 to-transparent opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-luxury-blue/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 mb-20 text-center">
        <p className="text-[10px] tracking-[0.25em] font-bold text-luxury-orange uppercase mb-4">Global Telemetry</p>
        <h2 className="text-4xl md:text-6xl font-display font-medium max-w-3xl mx-auto">
          Synchronized Nationwide Network.
        </h2>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 aspect-[16/9] md:aspect-[21/9] flex items-center justify-center">
        
        {/* Animated Grid */}
        <div className="absolute inset-0 border border-white/5 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

        {/* The SVG Map and Routes */}
        <svg viewBox="0 0 1000 500" className="w-full h-full relative z-20 drop-shadow-2xl">
          
          {/* Static Routes */}
          <g stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4,4" fill="none">
            <path d="M 350 150 Q 400 250 300 350" />
            <path d="M 300 350 Q 450 400 550 450" />
            <path d="M 350 150 Q 550 200 700 250" />
            <path d="M 700 250 Q 600 350 550 450" />
          </g>

          {/* Animated Active Routes */}
          <motion.path 
            d="M 300 350 Q 400 250 350 150" 
            stroke="#FF7A00" 
            strokeWidth="2" 
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
          />
          <motion.path 
            d="M 700 250 Q 550 200 350 150" 
            stroke="#10B981" 
            strokeWidth="2" 
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.5, ease: "easeInOut", delay: 0.8 }}
          />

          {/* Nodes */}
          <g className="cursor-pointer">
            <circle cx="350" cy="150" r="6" fill="#FFFFFF" />
            <circle cx="350" cy="150" r="12" fill="#FFFFFF" opacity="0.2" className="animate-ping" />
            <text x="365" y="155" fill="#FFFFFF" fontSize="12" fontWeight="bold" letterSpacing="0.1em" className="font-sans uppercase">Delhi HQ</text>
          </g>

          <g className="cursor-pointer">
            <circle cx="300" cy="350" r="6" fill="#FF7A00" />
            <circle cx="300" cy="350" r="12" fill="#FF7A00" opacity="0.2" className="animate-ping" />
            <text x="210" y="355" fill="#FFFFFF" fontSize="12" fontWeight="bold" letterSpacing="0.1em" className="font-sans uppercase">Mumbai Hub</text>
          </g>

          <g className="cursor-pointer">
            <circle cx="550" cy="450" r="6" fill="#FFFFFF" />
            <text x="565" y="455" fill="rgba(255,255,255,0.5)" fontSize="10" letterSpacing="0.1em" className="font-sans uppercase">Bengaluru</text>
          </g>

          <g className="cursor-pointer">
            <circle cx="700" cy="250" r="6" fill="#10B981" />
            <circle cx="700" cy="250" r="12" fill="#10B981" opacity="0.2" className="animate-ping" />
            <text x="715" y="255" fill="#FFFFFF" fontSize="12" fontWeight="bold" letterSpacing="0.1em" className="font-sans uppercase">Kolkata Hub</text>
          </g>

        </svg>

        {/* Overlay Tracking UI */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-10 left-10 glass-dark p-6 hidden md:block max-w-xs"
        >
          <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-4">
            <MapPin className="w-5 h-5 text-luxury-orange" />
            <span className="text-xs uppercase tracking-widest font-bold">Active Transit</span>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-[10px] text-white/50 uppercase tracking-widest mb-1">Status</p>
              <p className="text-sm font-secondary text-white">En route to Mumbai Terminal</p>
            </div>
            <div>
              <p className="text-[10px] text-white/50 uppercase tracking-widest mb-1">Expected Delivery</p>
              <p className="text-sm font-secondary text-luxury-emerald">On Schedule</p>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
