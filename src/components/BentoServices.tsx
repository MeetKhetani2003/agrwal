import { motion } from "framer-motion";
import { Home, Briefcase, Box, Truck, Shield } from "lucide-react";

const bentoItems = [
  {
    title: "Estate Relocations",
    icon: <Home className="w-8 h-8" />,
    desc: "Complete architectural blueprinting and white-glove transition for multi-million dollar estates.",
    span: "col-span-1 md:col-span-2 row-span-2",
    bg: "bg-luxury-blue",
    text: "text-white",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Commercial Shifting",
    icon: <Briefcase className="w-6 h-6" />,
    desc: "Zero-downtime enterprise migration.",
    span: "col-span-1 row-span-1",
    bg: "bg-white",
    text: "text-luxury-blue",
    img: ""
  },
  {
    title: "Art Crating",
    icon: <Box className="w-6 h-6" />,
    desc: "Museum-grade wooden enclosures.",
    span: "col-span-1 row-span-1",
    bg: "bg-luxury-orange",
    text: "text-white",
    img: ""
  },
  {
    title: "Enclosed Transport",
    icon: <Truck className="w-8 h-8" />,
    desc: "Hydraulic-loaded secure carriers for luxury automotive fleets ensuring absolute discretion.",
    span: "col-span-1 md:col-span-2 row-span-1",
    bg: "bg-luxury-blue-dark",
    text: "text-white",
    img: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Vault Storage",
    icon: <Shield className="w-6 h-6" />,
    desc: "Climate-regulated secure holding.",
    span: "col-span-1 md:col-span-2 row-span-1",
    bg: "bg-[#FAFAFA]",
    text: "text-luxury-blue",
    img: ""
  }
];

export default function BentoServices() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
        <p className="text-[10px] tracking-[0.25em] font-bold text-luxury-orange uppercase mb-4">Core Competencies</p>
        <h2 className="text-4xl md:text-6xl font-display font-medium text-luxury-blue">
          The Architecture of Movement.
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4 md:gap-6">
          {bentoItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 0.98, z: -10 }}
              className={`relative overflow-hidden group rounded-none ${item.span} ${item.bg} ${item.text} border border-slate-200/50 hover:shadow-2xl transition-shadow duration-500`}
            >
              {/* Optional Background Image */}
              {item.img && (
                <>
                  <div className="absolute inset-0 bg-black/40 z-10" />
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="absolute inset-0 w-full h-full object-cover z-0 opacity-60 group-hover:scale-110 group-hover:opacity-40 transition-all duration-700 ease-[0.16,1,0.3,1]"
                  />
                </>
              )}

              {/* Content */}
              <div className="relative z-20 h-full p-8 flex flex-col justify-between">
                <div className={`p-4 rounded-full inline-flex w-fit ${item.img ? 'bg-white/10 backdrop-blur-md' : 'bg-transparent'}`}>
                  {item.icon}
                </div>
                
                <div className="mt-8">
                  <h3 className="text-2xl font-display font-medium mb-3">{item.title}</h3>
                  <p className={`text-sm font-light font-secondary leading-relaxed max-w-sm ${item.text === 'text-white' ? 'text-white/80' : 'text-slate-500'}`}>
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
