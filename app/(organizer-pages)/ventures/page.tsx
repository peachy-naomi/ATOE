"use client";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import BlurFade from "@/app/components/magicui/blur-fade";
import Link from "next/link";
import { Leaf, Truck, PawPrint, ChevronRight, ArrowRight, Target, CheckCircle2 } from "lucide-react";

const VENTURES_UNITS = [
  {
    title: "Palm Oil Ecosystem",
    icon: Leaf,
    desc: "A vertically integrated operation in Ugbogui, Edo State, specializing in high-yield cultivation and industrial-grade crude palm oil extraction.",
    items: ["High-Yield Palm Plantations", "Crude Palm Oil Mill", "Kernel Cracking & Oil Extraction"],
    img: "/palmoil-plant.jpeg",
    stat: { value: "Grade A", label: "Industrial Oil" },
  },
  {
    title: "Animal Husbandry",
    icon: PawPrint,
    desc: "Modern, bio-secure rearing facilities for high-quality livestock, including cattle, goats, and poultry, ensuring consistent market supply.",
    items: ["Large Scale Cattle Ranching", "Goat & Sheep Breeding", "Advanced Poultry & Piggery"],
    img: "/pig3.jpeg",
    stat: { value: "Bio-Secure", label: "Rearing Facility" },
  },
  {
    title: "ATOE Logistics",
    icon: Truck,
    desc: "Strategic haulage and supply chain management designed to bridge the gap between agricultural production and regional markets.",
    items: ["Heavy Duty Haulage", "Supply Chain Optimization", "Regional Fleet Management"],
    img: "/logistics.jpeg",
    stat: { value: "Regional", label: "Logistics Hub" },
  },
];

const OBJECTIVES = [
  { title: "Operational Excellence", desc: "Implementing best-in-class industrial practices to maximize efficiency." },
  { title: "Market Expansion", desc: "Penetrating new Nigerian markets and exploring global export channels." },
  { title: "Sustainability", desc: "Adopting eco-friendly methods to ensure long-term resource conservation." },
  { title: "Community Impact", desc: "Supporting Edo State through job creation and local initiatives." },
];

export default function VenturesPage() {
  return (
    <main className="bg-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-48 pb-28 bg-[#1D1D1D] overflow-hidden">
        <div className="absolute inset-0 opacity-20 grayscale">
          <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <BlurFade delay={0.2} inView>
            <p className="text-secondary font-black uppercase tracking-[0.4em] text-[10px] mb-5">Subsidiary of ATOE Group</p>
            <h1 className="text-5xl lg:text-7xl font-bold text-white tracking-tighter leading-none mb-8 uppercase">
              D.E. Atoe <br /> <span className="text-secondary italic font-light">Ventures</span> Ltd.
            </h1>
            <p className="text-gray-400 text-sm max-w-xl leading-relaxed border-l-2 border-secondary/30 pl-6 italic">
              Based in Ugbogui, Edo State, D.E. ATOE Integrated Ventures is a diversified leader in agribusiness, 
              driving the future of palm oil processing and large-scale animal husbandry in Nigeria.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* ── OBJECTIVES SECTION ── */}
      <section className="py-24 bg-gray-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-1">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary">Strategic Vision</span>
              <h2 className="text-3xl font-bold text-primary mt-4 mb-6">Our Core Objectives</h2>
              <p className="text-gray-500 text-sm leading-relaxed">We are committed to a revenue growth rate of 15% annually through innovation and sustainable expansion.</p>
            </div>
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
              {OBJECTIVES.map((obj, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 group hover:border-secondary/20 transition-all">
                  <CheckCircle2 className="text-secondary mb-4 group-hover:scale-110 transition-transform" size={20} />
                  <h4 className="text-sm font-black uppercase tracking-widest text-primary mb-2">{obj.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{obj.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BUSINESS UNITS ── */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6 space-y-32">
          {VENTURES_UNITS.map((unit, idx) => (
            <div key={idx} className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
              <div className="w-full lg:w-1/2">
                <BlurFade delay={0.2} inView>
                  <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden border-8 border-gray-50 shadow-2xl">
                    <img src={unit.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={unit.title} />
                    <div className="absolute bottom-6 right-6 bg-white rounded-2xl px-5 py-3 shadow-xl">
                      <p className="text-lg font-black text-primary tracking-tighter">{unit.stat.value}</p>
                      <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">{unit.stat.label}</p>
                    </div>
                  </div>
                </BlurFade>
              </div>
              <div className="w-full lg:w-1/2">
                <BlurFade delay={0.3} inView>
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                    <unit.icon className="text-secondary" size={24} />
                  </div>
                  <h2 className="text-3xl font-bold text-primary mb-6 tracking-tight italic">{unit.title}</h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8">{unit.desc}</p>
                  <ul className="space-y-4">
                    {unit.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-primary text-[10px] font-black uppercase tracking-[0.2em] border-b border-gray-50 pb-3 last:border-0">
                        <ChevronRight className="text-secondary" size={14} /> {item}
                      </li>
                    ))}
                  </ul>
                </BlurFade>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-primary">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-2">Partner With Us</p>
            <h3 className="text-2xl font-bold text-white italic leading-snug">Empowering Nigeria Through <br className="hidden md:block" /> Agricultural Innovation.</h3>
          </div>
          <Link href="/contact" className="inline-flex items-center gap-3 bg-secondary text-white px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-primary active:scale-95 transition-all shadow-2xl">
            Inquire About Ventures <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}