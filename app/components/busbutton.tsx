"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BusButton() {
  return (
    /* The Container with a subtle Red Glow effect */
    <div className="relative group inline-block">
      
      {/* 1. Subtle Background Pulse (Makes the button look 'Alive') */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 bg-secondary blur-lg -z-10 rounded-lg"
      />

      {/* 2. The Link 
          - href="/#subsidiaries" scrolls the user down to the companies section
      */}
      <Link 
        href="/#subsidiaries" 
        className="relative z-10 bg-secondary text-white px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all hover:bg-black hover:shadow-2xl active:scale-95 whitespace-nowrap"
      >
        Explore Our Businesses
        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}