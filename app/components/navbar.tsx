"use client"; 
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);

  return (
    <nav className="fixed w-full z-[100] bg-white backdrop-blur-md border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
        
          <Image 
            src="/atoe-logo.jpeg" 
            alt="ATOE Group Logo" 
            width={72}
            height={72} 
            className="w-16 lg:w-18 h-auto object-contain"
            priority
          />
        
        {/* DESKTOP NAV */}
        <div className="hidden lg:flex items-center gap-10">
          {[
            { name: "Home", href: "/" },
            { name: "About Us", href: "/about" },
            { name: "Gallery", href: "/gallery" }
          ].map(link => (
            <Link key={link.name} href={link.href} className="text-[11px] font-black uppercase tracking-widest text-primary hover:text-secondary transition">
              {link.name}
            </Link>
          ))}
          
          <div className="group relative py-4">
            <button className="text-[11px] font-black uppercase tracking-widest text-primary flex items-center gap-1.5 hover:text-secondary transition">
              Our Companies <ChevronDown size={12} />
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 hidden group-hover:block w-72 bg-white shadow-2xl border border-gray-50 rounded-2xl p-2 animate-in fade-in slide-in-from-top-2">
              {[
                { name: "D.E. Atoe Enterprises", sub: "Real Estate, Water & Food", href: "/enterprises" },
                { name: "Integrated Ventures", sub: "Agric, Oil & Logistics", href: "/ventures" }
              ].map(item => (
                <Link key={item.name} href={item.href} className="block p-4 hover:bg-gray-50 rounded-xl group/link">
                  <p className="text-xs font-black text-primary group-hover/link:text-secondary transition">{item.name}</p>
                  <p className="text-[10px] text-gray-400 font-medium">{item.sub}</p>
                </Link>
              ))}
            </div>
          </div>

          <Link href="/contact" className="bg-primary text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-secondary transition-all shadow-lg shadow-black/5">
            Contact HQ
          </Link>
        </div>

        {/* MOBILE TRIGGER */}
        <button className="lg:hidden p-2 text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div className={`lg:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 transition-all duration-300 ${isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-5 invisible"}`}>
        <div className="p-8 flex flex-col gap-6 font-black uppercase tracking-widest text-[11px] text-primary">
          <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about" onClick={() => setIsOpen(false)}>About Us</Link>
          
          <div className="space-y-4">
            <button onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)} className="flex items-center justify-between w-full uppercase">
              Our Companies <ChevronDown size={16} className={isMobileDropdownOpen ? 'rotate-180' : ''} />
            </button>
            {isMobileDropdownOpen && (
              <div className="pl-4 space-y-4 border-l-2 border-secondary/20">
                <Link href="/enterprises" onClick={() => setIsOpen(false)} className="block">D.E. Atoe Enterprises</Link>
                <Link href="/ventures" onClick={() => setIsOpen(false)} className="block">Integrated Ventures</Link>
              </div>
            )}
          </div>

          <Link href="/gallery" onClick={() => setIsOpen(false)}>Gallery</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="bg-primary text-white text-center py-4 rounded-xl mt-4">Contact HQ</Link>
        </div>
      </div>
    </nav>
  );
}