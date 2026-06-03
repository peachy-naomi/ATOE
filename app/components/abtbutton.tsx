"use client";
import { motion } from "framer-motion";
import Link from "next/link"; // 1. Import the Link component

export default function AbtButton() {
  return (
    /* The Container remains the same to preserve the 2px animated border */
    <div className="relative group p-[2px] inline-block overflow-hidden rounded-lg shadow-sm">
      
      {/* 2. The Animation (Spinning behind the link) */}
      <motion.div
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          background: "conic-gradient(from 0deg, transparent 70%, #E31E24 100%)",
        }}
        className="absolute inset-[-200%] z-0"
      />

      {/* 3. Changed <button> to <Link> 
          - Added href="/about"
          - Kept all classes for styling
      */}
      <Link 
        href="/about" 
        className="relative z-10 bg-white border border-transparent text-primary px-8 py-4 rounded-[6px] font-bold transition-all group-hover:bg-primary group-hover:text-white flex items-center justify-center w-full h-full whitespace-nowrap"
      >
        About the Group
      </Link>
    </div>
  );
}