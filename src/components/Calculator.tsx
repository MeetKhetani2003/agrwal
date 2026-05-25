import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { Calculator as CalcIcon, Shield, Package, Truck, ArrowRight } from "lucide-react";

export default function Calculator() {
  const [propertyType, setPropertyType] = useState("3bhk");
  const [distance, setDistance] = useState(500);
  const [tier, setTier] = useState("premium");

  const estimate = useMemo(() => {
    let base = 25000;
    const multipliers: Record<string, number> = { "1bhk": 0.8, "2bhk": 1.2, "3bhk": 1.8, "villa": 3.5 };
    const tierMultipliers: Record<string, number> = { "essential": 1, "premium": 1.4, "luxury": 2.2 };
    
    base *= (multipliers[propertyType] || 1);
    base += (distance * 65);
    base *= (tierMultipliers[tier] || 1);
    
    return Math.round(base);
  }, [propertyType, distance, tier]);

  return (
    <section className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-24">
          <p className="text-[10px] tracking-[0.25em] font-bold text-luxury-orange uppercase mb-4">Investment</p>
          <h2 className="text-4xl md:text-5xl font-display font-medium text-luxury-blue">
            Transparent Telemetry.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/50">
          
          {/* Controls */}
          <div className="lg:col-span-7 p-8 md:p-12 space-y-12">
            
            {/* Property */}
            <div>
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400 block mb-6">Property Scale</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { id: "1bhk", label: "Apartment" },
                  { id: "2bhk", label: "Residence" },
                  { id: "3bhk", label: "Penthouse" },
                  { id: "villa", label: "Estate" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setPropertyType(item.id)}
                    className={`py-4 px-2 rounded-xl border text-[10px] font-bold uppercase tracking-widest transition-all ${
                      propertyType === item.id 
                        ? "bg-luxury-blue border-luxury-blue text-white shadow-lg shadow-luxury-blue/20" 
                        : "bg-transparent border-slate-200 text-slate-500 hover:border-luxury-blue/50"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Distance */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400 block">Transit Range</label>
                <span className="text-sm font-bold text-luxury-orange font-display">{distance} km</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="3000" 
                value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-full appearance-none cursor-pointer accent-luxury-blue"
              />
            </div>

            {/* Service Tier */}
            <div>
              <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400 block mb-6">Service Tier</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { id: "essential", label: "Essential", icon: <Package className="w-4 h-4" /> },
                  { id: "premium", label: "Premium", icon: <Truck className="w-4 h-4" /> },
                  { id: "luxury", label: "White-Glove", icon: <Shield className="w-4 h-4" /> }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTier(t.id)}
                    className={`py-4 px-4 rounded-xl border flex items-center justify-center gap-2 transition-all ${
                      tier === t.id 
                        ? "bg-luxury-orange/10 border-luxury-orange text-luxury-orange" 
                        : "bg-transparent border-slate-200 text-slate-500 hover:border-luxury-orange/50"
                    }`}
                  >
                    {t.icon}
                    <span className="text-[10px] font-bold uppercase tracking-widest">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-5 bg-slate-900 text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-blue blur-[100px] rounded-full opacity-50 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-luxury-orange blur-[80px] rounded-full opacity-30 pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8 text-luxury-orange">
                <CalcIcon className="w-5 h-5" />
                <span className="text-[10px] uppercase tracking-widest font-bold">Estimated Investment</span>
              </div>
              
              <div className="text-6xl font-display font-medium text-white mb-12">
                ₹{estimate.toLocaleString('en-IN')}
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-white/10 text-sm font-secondary">
                  <span className="text-white/60">Base Logistics</span>
                  <span>Included</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-white/10 text-sm font-secondary">
                  <span className="text-white/60">Transit Insurance</span>
                  <span>Calculated dynamically</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-white/10 text-sm font-secondary">
                  <span className="text-white/60">White-Glove Packing</span>
                  <span className="text-luxury-orange capitalize">{tier}</span>
                </div>
              </div>
            </div>

            <button className="relative z-10 w-full mt-12 py-5 bg-white text-black font-semibold uppercase tracking-wider text-sm flex items-center justify-center gap-3 hover:bg-slate-100 transition-colors rounded-xl">
              Initiate Booking
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
