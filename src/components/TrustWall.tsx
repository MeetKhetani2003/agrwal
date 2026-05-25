import { motion } from "framer-motion";
import { Star, Shield, Users, Clock } from "lucide-react";

export default function TrustWall() {
  const cards = [
    { title: "5000+", desc: "Successful Relocations", icon: <Star className="w-6 h-6 text-luxury-orange" /> },
    { title: "150+", desc: "Global Cities Served", icon: <Shield className="w-6 h-6 text-luxury-emerald" /> },
    { title: "99.8%", desc: "Damage-Free Record", icon: <Users className="w-6 h-6 text-luxury-blue" /> },
    { title: "24/7", desc: "Concierge Support", icon: <Clock className="w-6 h-6 text-luxury-orange" /> }
  ];

  return (
    <section className="py-32 bg-[#F8FAFC] relative overflow-hidden flex flex-col items-center justify-center min-h-[80vh]">
      
      <div className="text-center mb-24 z-10">
        <p className="text-[10px] tracking-[0.25em] font-bold text-luxury-orange uppercase mb-4">Unmatched Reliability</p>
        <h2 className="text-4xl md:text-5xl font-display font-medium text-luxury-blue">
          Engineered for Trust.
        </h2>
      </div>

      <div className="relative w-full max-w-7xl mx-auto h-[400px] flex items-center justify-center">
        
        {/* Animated Background Blob */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute w-[600px] h-[600px] bg-gradient-to-tr from-luxury-blue/5 to-luxury-orange/5 rounded-full blur-[100px] pointer-events-none"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6 z-10 w-full">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="glass p-8 flex flex-col items-center text-center group cursor-pointer bg-white/40"
            >
              <div className="mb-6 p-4 rounded-full bg-white shadow-sm group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="text-4xl font-display font-bold text-luxury-blue mb-2">{card.title}</h3>
              <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
