"use client";

import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import BlurFade from "@/app/components/magicui/blur-fade";
import { Target, Eye, Shield, Users, Award, TrendingUp } from "lucide-react";
import Image from "next/image";

const STATS = [
  { value: "4+", label: "Years in Operation" },
  { value: "2", label: "Major Subsidiaries" },
  { value: "6+", label: "Business Sectors" },
  { value: "100%", label: "Nigerian Owned" },
];

const VALUES = [
  { title: "Integrity", icon: Shield, desc: "Transparency in every transaction and partnership we enter." },
  { title: "Innovation", icon: TrendingUp, desc: "Modernizing traditional industries through technology." },
  { title: "Excellence", icon: Award, desc: "Uncompromising quality across all products and services." },
  { title: "Community", icon: Users, desc: "Empowering the local workforce and surrounding communities." },
];

const TEAM = [
  { src: "/atoe1.jpeg", name: "David E. Atoe", role: "Group Chairman" },
  { src: "/atoe2.jpeg", name: "Sarah Atoe", role: "Director" },
  { src: "/atoe3.jpeg", name: "Emmanuel Atoe", role: "Director" },
  { src: "/atoe4.jpeg", name: "Executive Team", role: "Management" },
  { src: "/atoe5.jpeg", name: "Executive Team", role: "Management" },
];

export default function AboutPage() {
  return (
    <main className="bg-white selection:bg-secondary selection:text-white">
      <Navbar />

      {/* ── 1. HERO SECTION ── */}
      <section className="pt-40 pb-16 bg-gray-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <BlurFade delay={0.1} inView>
            <p className="text-secondary font-black uppercase tracking-[0.4em] text-[10px] mb-4">
              Our Corporate Identity
            </p>
            <h1 className="text-4xl lg:text-6xl font-bold text-primary tracking-tighter leading-tight">
              About <span className="italic">ATOE Group</span>
            </h1>
            <p className="text-gray-400 text-sm mt-5 max-w-lg leading-relaxed uppercase tracking-widest font-bold">
              A premier Nigerian conglomerate built on four years of integrity and industrial excellence.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* ── 2. STATS STRIP ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-gray-100">
            {STATS.map((stat, i) => (
              <BlurFade key={i} delay={0.1 + i * 0.07} inView>
                <div className="py-10 px-6 text-center group">
                  <p className="text-4xl font-black text-primary tracking-tighter group-hover:text-secondary transition-colors">
                    {stat.value}
                  </p>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em] mt-2">
                    {stat.label}
                  </p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. OUR STORY SECTION ── */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <BlurFade delay={0.2} inView>
            <div className="relative h-[480px] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-gray-50">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070"
                fill
                className="object-cover"
                alt="ATOE Group Headquarters"
              />
              <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md rounded-2xl px-6 py-4 shadow-xl border border-gray-100">
                <p className="text-[10px] font-black uppercase tracking-widest text-secondary mb-1">Established</p>
                <p className="text-3xl font-black text-primary tracking-tighter">2021</p>
              </div>
            </div>
          </BlurFade>

          <div className="space-y-8">
            <BlurFade delay={0.3} inView>
              <span className="text-secondary font-black uppercase tracking-[0.4em] text-[10px]">The Legacy</span>
              <h2 className="text-4xl font-bold text-primary tracking-tight leading-none mt-4">
                Four Years of <br />Building Nigeria.
              </h2>
              <div className="space-y-6 text-gray-500 text-sm md:text-base leading-relaxed italic border-l-4 border-secondary/20 pl-8 mt-8">
                <p>
                  ATOE Group Limited is a premier conglomerate with a rich history spanning
                  over four years of excellence in Nigeria. Founded on the principles of
                  integrity and hard work, we have grown into a diversified umbrella brand.
                </p>
                <p className="not-italic text-gray-400 font-bold uppercase tracking-wider text-[11px]">
                  Specializing in agricultural processing, property development, and integrated logistics.
                </p>
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* ── 4. MISSION & VISION ── */}
      <section className="py-24 bg-[#2B2B2B] text-white">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "To provide high-quality products across agricultural and industrial sectors through innovative practices that ensure long-term sustainability.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              text: "To become the most trusted conglomerate in Africa — recognized for excellence, transformation, and the communities we empower.",
            },
          ].map((item, idx) => (
            <BlurFade key={idx} delay={0.2 + idx * 0.1} inView>
              <div className="p-12 rounded-[3rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500 group h-full">
                <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <item.icon className="text-secondary" size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-4 italic tracking-tight">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* ── 5. REFINED RESPONSIVE TEAM SECTION ── */}
      <section className="py-32 bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-5 space-y-8">
              <BlurFade delay={0.2} inView>
                <p className="text-secondary font-black text-[10px] tracking-[0.5em] uppercase mb-4">
                  Leadership
                </p>
                <h2 className="text-5xl font-black text-primary tracking-tighter leading-[0.9] mb-8">
                  <span className="text-secondary italic font-light block text-3xl mb-3 tracking-normal">Visionary</span>
                  PEOPLE.
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed border-l-2 border-secondary/20 pl-6 italic mb-10">
                  United by shared values and 4 years of rapid industrial growth, our leadership 
                  directs the strategic path of the ATOE Conglomerate toward national excellence.
                </p>

                <div className="grid grid-cols-2 gap-6 pt-8 border-t border-gray-100">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-primary mb-1">Foundational</p>
                    <p className="text-[10px] text-gray-400 leading-tight uppercase font-bold">Rooted in integrity and local community impact.</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-[0.3em] text-primary mb-1">Strategic</p>
                    <p className="text-[10px] text-gray-400 leading-tight uppercase font-bold">Focused on scalable agribusiness and logistics.</p>
                  </div>
                </div>
              </BlurFade>
            </div>

            {/* Right Collage - Fixed Responsive Logic */}
            <div className="lg:col-span-7 relative">
              <BlurFade delay={0.4} inView>
                {/* transform rotate stays, but container height is set for mobile visibility */}
                <div className="transform -rotate-3 scale-105 grid grid-cols-2 md:grid-cols-3 gap-[2px] bg-secondary border-2 border-secondary rounded-[2.5rem] overflow-hidden shadow-2xl">
                  
                  {/* Image 1 - Main Anchor (row-span-2 on all screens to fill grid) */}
                  <div className="relative h-64 sm:h-80 md:h-[420px] bg-gray-100 row-span-2">
                    <Image src={TEAM[0].src} fill className="object-cover" alt="Group Leadership" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6">
                      <p className="text-white font-black text-xs md:text-sm uppercase tracking-tighter">Group Leadership</p>
                    </div>
                  </div>

                  {/* Image 2 */}
                  <div className="relative h-32 sm:h-40 md:h-[209px] bg-gray-100">
                    <Image src={TEAM[1].src} fill className="object-cover transition-all duration-500 hover:scale-105" alt="Team member" />
                  </div>

                  {/* Image 3 */}
                  <div className="relative h-32 sm:h-40 md:h-[209px] bg-gray-100">
                    <Image src={TEAM[2].src} fill className="object-cover transition-all duration-500 hover:scale-105" alt="Team member" />
                  </div>

                  {/* Image 4 */}
                  <div className="relative h-32 sm:h-40 md:h-[209px] bg-gray-100">
                    <Image src={TEAM[3].src} fill className="object-cover transition-all duration-500 hover:scale-105" alt="Team member" />
                  </div>

                  {/* Image 5 */}
                  <div className="relative h-32 sm:h-40 md:h-[209px] bg-gray-100">
                    <Image src={TEAM[4].src} fill className="object-cover transition-all duration-500 hover:scale-105" alt="Team member" />
                  </div>

                </div>
              </BlurFade>
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. CORE VALUES ── */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <BlurFade delay={0.1} inView>
            <div className="text-center mb-16">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary mb-2">Our DNA</p>
              <h2 className="text-3xl font-bold text-primary italic tracking-tight">Company Values</h2>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value, idx) => (
              <BlurFade key={idx} delay={0.1 + idx * 0.08} inView>
                <div className="bg-white border border-gray-100 rounded-[2rem] p-8 hover:shadow-xl hover:border-secondary/20 transition-all duration-500 group h-full">
                  <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <value.icon className="text-secondary" size={20} />
                  </div>
                  <h4 className="font-black text-primary text-xs mb-3 uppercase tracking-widest">
                    {value.title}
                  </h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{value.desc}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}