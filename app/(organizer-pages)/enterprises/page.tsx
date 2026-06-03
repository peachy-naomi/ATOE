"use client";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import BlurFade from "@/app/components/magicui/blur-fade";
import Link from "next/link";
import { Factory, Home, Droplets, ChevronRight, ArrowRight, ShieldCheck, TrendingUp, Users } from "lucide-react";

const ENTERPRISE_UNITS = [
  {
    title: "Garri Processing Factory",
    icon: Factory,
    desc: "Utilizing modern processing facilities to deliver export-quality white and yellow garri, meeting the rising demand for premium Nigerian staples.",
    items: ["Modern Processing Systems", "Strict Hygienic Standards", "Wholesale & Export Distribution"],
    img: "/garri.jpeg",
    stat: { value: "Premium", label: "Export Grade" },
  },
  {
    title: "Real Estate Development",
    icon: Home,
    desc: "Developing high-standard residential and industrial properties in Edo State's rapidly expanding corridors to meet the need for quality housing.",
    items: ["Residential Estate Projects", "Industrial Property Leasing", "Property Asset Management"],
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073",
    stat: { value: "Architectural", label: "Excellence" },
  },
  {
    title: "Water Factory",
    icon: Droplets,
    desc: "Certified bottled and sachet water production powered by NAFDAC-compliant multi-stage filtration for the highest level of purity.",
    items: ["NAFDAC Certified Quality", "Multi-Stage Purification", "Bottled & Sachet Supply"],
    img: "/bottled-water.jpeg",
    stat: { value: "Certified", label: "High Purity" },
  },
];

export default function EnterprisesPage() {
  return (
    <main className="bg-white">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative pt-48 pb-28 bg-[#1D1D1D] overflow-hidden">
        <div className="absolute inset-0 opacity-20 grayscale">
          <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <BlurFade delay={0.2} inView>
            <p className="text-secondary font-black uppercase tracking-[0.4em] text-[10px] mb-5">Subsidiary of ATOE Group</p>
            <h1 className="text-5xl lg:text-7xl font-bold text-white tracking-tighter leading-none mb-8 uppercase">
              D.E. Atoe <br /> <span className="text-secondary italic font-light">Enterprises</span> Ltd.
            </h1>
            <p className="text-gray-400 text-sm max-w-xl leading-relaxed border-l-2 border-secondary/30 pl-6 italic">
              Located in the rapidly growing Udo Community, D. E. ATOE Enterprises LTD is a multifaceted leader dedicated 
              to food processing, clean water production, and modern real estate development.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* ── OBJECTIVES ── */}
      <section className="py-24 bg-secondary/5 border-b border-secondary/10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary">Our Purpose</span>
            <h2 className="text-3xl font-bold text-primary mt-2">Operational Objectives</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: TrendingUp, title: "Scalable Growth", text: "Establishing a profitable model that ensures long-term industrial sustainability." },
              { icon: ShieldCheck, title: "Quality Assurance", text: "Maintaining NAFDAC-level standards across our water and food facilities." },
              { icon: Users, title: "Social Progress", text: "Creating meaningful local employment and fostering regional economic development." }
            ].map((obj, i) => (
              <div key={i} className="text-center group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <obj.icon className="text-secondary" size={24} />
                </div>
                <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-3">{obj.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{obj.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BUSINESS UNITS ── */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6 space-y-32">
          {ENTERPRISE_UNITS.map((unit, idx) => (
            <div key={idx} className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
              <div className="w-full lg:w-1/2">
                <BlurFade delay={0.2} inView>
                  <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden border-8 border-gray-50 shadow-2xl">
                    <img src={unit.img} className="w-full h-full object-cover" alt={unit.title} />
                    <div className="absolute bottom-6 left-6 bg-white rounded-2xl px-5 py-3 shadow-xl">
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
      <section className="py-20 bg-[#2B2B2B]">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-2">Connect with us</p>
            <h3 className="text-2xl font-bold text-white italic leading-snug">Secure Your Future with <br className="hidden md:block" /> Our Real Estate & Consumer Products.</h3>
          </div>
          <Link href="/contact" className="inline-flex items-center gap-3 bg-secondary text-white px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-primary active:scale-95 transition-all shadow-2xl">
            Contact Enterprises <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}