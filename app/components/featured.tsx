"use client";
import { ArrowRight, Droplets, Leaf, Home, Factory, Truck, PawPrint } from 'lucide-react';
import Link from 'next/link';

// 1. COMPLETE PRODUCT ARRAY
const products = [
  {
    name: "Premium Processed Garri",
    subsidiary: "Enterprises",
    desc: "Export-quality, finely processed white and yellow garri from our modern food factory.",
    icon: Factory,
    image: "/garri.jpeg"
  },
  {
    name: "Red Palm Oil",
    subsidiary: "Ventures",
    desc: "Grade A industrial and domestic red palm oil produced from our sustainable plantations.",
    icon: Leaf,
    image: "/red-oil.jpeg"
  },
  {
    name: "Real Estate Development",
    subsidiary: "Enterprises",
    desc: "High-end residential and industrial property developments across key regions.",
    icon: Home,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop"
  },
  {
    name: "Livestock & Husbandry",
    subsidiary: "Ventures",
    desc: "Healthy Cattle, Goats, Sheep, and Pigs reared in bio-secure, modern environments.",
    icon: PawPrint,
    image: "/pig3.jpeg"
  },
  {
    name: "Clean Water Factory",
    subsidiary: "Enterprises",
    desc: "Standard sachet and bottled water production with certified multi-stage filtration.",
    icon: Droplets,
    image: "/bottled-water.jpeg"
  },
  {
    name: "ATOE Logistics",
    subsidiary: "Ventures",
    desc: "Professional haulage and transport solutions for industrial and agricultural goods.",
    icon: Truck,
    image: "/logistics.jpeg"
  }
];

export default function FeaturedProducts() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">

        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-lg">
            <span className="text-[20px] font-black uppercase tracking-[0.3em] text-secondary block mb-4">
              Featured Products
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary mt-2 mb-4 italic tracking-tighter">
              Quality Across All <span className="not-italic">Sectors</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed border-l-2 border-gray-100 pl-6">
              From our farms to your home — we ensure excellence in every product and service 
              delivered through our specialized subsidiaries.
            </p>
          </div>
          
          <Link 
            href="/gallery" 
            className="text-xs text-secondary font-black uppercase tracking-widest flex items-center gap-2 group whitespace-nowrap"
          >
            View Full Catalog
            <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
          </Link>
        </div>

        {/* PRODUCTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((item, index) => {
            const isEnterprises = item.subsidiary === 'Enterprises';
            
            return (
              <div
                key={index}
                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-black/5 transition-all duration-500"
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                  {/* Subtle Dark Overlay */}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
                  
                  {/* Category Badge */}
                  <span className="absolute top-4 left-4 bg-secondary text-white text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full shadow-lg">
                    {item.subsidiary}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 lg:p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                        <item.icon size={16} className="text-secondary" />
                    </div>
                    <h3 className="text-base font-bold text-primary tracking-tight">{item.name}</h3>
                  </div>
                  
                  <p className="text-gray-500 text-xs leading-relaxed mb-8 h-12 overflow-hidden">
                    {item.desc}
                  </p>
                  
                  {/* INQUIRE BUTTON - Directs to Contact Page */}
                  <Link
                    href="/contact"
                    className="w-full py-4 rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-center text-primary text-[10px] font-black uppercase tracking-widest hover:bg-secondary hover:text-white transition-all duration-300 shadow-sm"
                  >
                    Inquire Now
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}