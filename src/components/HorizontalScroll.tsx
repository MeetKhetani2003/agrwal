import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const stories = [
  {
    id: 1,
    title: "Luxury Home Relocation",
    subtitle: "RESIDENTIAL",
    desc: "Bespoke crating and extreme care for your most valuable possessions, ensuring perfect placement in your new estate.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    title: "Office Relocation",
    subtitle: "CORPORATE",
    desc: "Zero-downtime enterprise shifting managed by IT infrastructure experts and logistics specialists.",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    title: "Vehicle Transportation",
    subtitle: "AUTOMOTIVE",
    desc: "Enclosed, hydraulic-loaded carriers designed for vintage, hybrid, and hypercar fleets.",
    img: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 4,
    title: "Storage Solutions",
    subtitle: "WAREHOUSING",
    desc: "Climate-controlled, biometric-secured vaults for your priceless art and antique collections.",
    img: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&w=1200&q=80"
  }
];

export default function HorizontalScroll() {
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-white">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
        {/* Section Header */}
        <div className="absolute top-12 md:top-24 left-6 md:left-24 z-10">
          <p className="text-[10px] tracking-[0.25em] font-bold text-luxury-orange uppercase mb-4">The Portfolio</p>
          <h2 className="text-4xl md:text-6xl font-display font-medium text-luxury-blue max-w-sm leading-tight">
            Curated Experiences.
          </h2>
        </div>

        {/* Horizontal Moving Content */}
        <motion.div style={{ x }} className="flex gap-12 px-6 md:px-24 pt-32 h-[60vh] min-w-max">
          {stories.map((story) => (
            <div 
              key={story.id} 
              className="relative w-[85vw] md:w-[60vw] lg:w-[45vw] h-full overflow-hidden group"
            >
              {/* Image Container with Parallax Zoom */}
              <div className="absolute inset-0 bg-slate-900 overflow-hidden">
                <img 
                  src={story.img} 
                  alt={story.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-1000 ease-[0.16,1,0.3,1]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Text Content */}
              <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end text-white">
                <p className="text-[10px] tracking-[0.2em] font-bold text-luxury-orange uppercase mb-3">
                  {story.subtitle}
                </p>
                <h3 className="text-3xl md:text-5xl font-display font-medium mb-6">
                  {story.title}
                </h3>
                <p className="text-sm md:text-base font-light text-white/80 max-w-md font-secondary leading-relaxed mb-8">
                  {story.desc}
                </p>
                
                <button className="flex items-center gap-3 text-xs uppercase tracking-widest font-bold group/btn">
                  Explore Service
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
