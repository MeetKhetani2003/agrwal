import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  { id: "01", title: "Virtual Inspection", desc: "Detailed algorithmic assessment of your belongings to calculate volume and specialized crating requirements." },
  { id: "02", title: "Bespoke Packing", desc: "Utilization of multi-layer anti-static bubble wrap and custom-built wooden crates for high-value items." },
  { id: "03", title: "Secure Loading", desc: "Hydraulic lifters and enclosed carriers ensuring zero structural stress during transition." },
  { id: "04", title: "GPS Telemetry", desc: "Live satellite tracking and climate-control monitoring of your assets during transit." },
  { id: "05", title: "White-Glove Setup", desc: "Unpacking, debris removal, and architectural placement according to your specific blueprints." }
];

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Animate the line height based on scroll
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="bg-white py-32" ref={containerRef}>
      <div className="max-w-4xl mx-auto px-6 relative">
        
        <div className="text-center mb-32">
          <p className="text-[10px] tracking-[0.25em] font-bold text-luxury-orange uppercase mb-4">Methodology</p>
          <h2 className="text-4xl md:text-5xl font-display font-medium text-luxury-blue">
            The Precision Protocol.
          </h2>
        </div>

        <div className="relative">
          {/* Background Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2" />
          
          {/* Animated Foreground Line */}
          <motion.div 
            style={{ height: lineHeight }}
            className="absolute left-8 md:left-1/2 top-0 w-[2px] bg-luxury-orange -translate-x-1/2 origin-top"
          />

          <div className="space-y-32">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div 
                  key={step.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex items-center ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'} flex-col md:justify-between`}
                >
                  {/* Node */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-2 border-luxury-orange rounded-full z-10" />
                  
                  {/* Content Box */}
                  <div className={`ml-20 md:ml-0 w-full md:w-[45%] ${isEven ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}>
                    <span className="text-[100px] font-display font-bold text-slate-100 leading-none absolute top-1/2 -translate-y-1/2 -z-10 opacity-50 select-none">
                      {step.id}
                    </span>
                    <h3 className="text-2xl font-display font-medium text-luxury-blue mb-4">{step.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-secondary">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
