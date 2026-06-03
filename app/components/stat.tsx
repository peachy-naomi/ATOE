"use client";
import { motion } from "framer-motion";
import { Clock, Map, Factory, BarChart3 } from "lucide-react";

const STATS_DATA = [
  {
    label: "Years Experience",
    value: "4+",
    icon: Clock,
  },
  {
    label: "Hectares Managed",
    value: "10+",
    icon: Map,
  },
  {
    label: "Modern Factories",
    value: "3",
    icon: Factory,
  },
  {
    label: "Monthly Output",
    value: "10k+",
    icon: BarChart3,
  },
];

export default function Stats() {
  return (
    <section className="relative w-full overflow-hidden bg-secondary">
      {/* 1. Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/atoe_warehouse.jpeg" 
          alt="Industrial Background"
          className="w-full h-full object-cover opacity-20 grayscale mix-blend-overlay"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 lg:py-24">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          
          {/* Left Side: Brand Narrative */}
          <div className="lg:col-span-2">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/60 mb-4 block">
              Proven Track Record
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight tracking-tighter">
              Over Four Years <br />of Excellence
            </h2>
            <p className="text-white/70 leading-relaxed text-sm md:text-base italic border-l-2 border-white/20 pl-6">
              ATOE Group Limited is a premier conglomerate with a rich history of driving industrial 
              and agricultural transformation. We operate with a vision to build sustainable 
              businesses that empower local communities.
            </p>
          </div>

          {/* Right Side: Stats Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 gap-x-8 gap-y-12">
              {STATS_DATA.map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="group"
                >
                  <div className="flex items-center gap-4 mb-2">
                    {/* Subtle Icon matching Subsidiary style */}
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <stat.icon size={18} className="text-white" />
                    </div>
                    <p className="text-white text-4xl lg:text-5xl font-black tracking-tighter">
                      {stat.value}
                    </p>
                  </div>
                  <p className="text-white/60 text-[10px] font-black uppercase tracking-[0.2em] ml-14">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}