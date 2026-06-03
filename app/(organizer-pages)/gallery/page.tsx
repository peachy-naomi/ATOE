"use client";
import { useState, useEffect } from "react";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";
import BlurFade from "@/app/components/magicui/blur-fade";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2, ChevronLeft, ChevronRight } from "lucide-react";

type Category = "All" | "Enterprises" | "Ventures";

const GALLERY_IMAGES = [
  { src: "/garri.jpeg", label: "Garri Processing", category: "Enterprises" as Category },
  { src: "/palmoil-plant.jpeg", label: "Palm Oil Plantation", category: "Ventures" as Category },
  { src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop", label: "Real Estate Development", category: "Enterprises" as Category },
  { src: "/goat.jpeg", label: "Animal Husbandry", category: "Ventures" as Category },
  { src: "/bottled-water.jpeg", label: "Water Factory", category: "Enterprises" as Category },
  { src: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=800&auto=format&fit=crop", label: "ATOE Logistics Fleet", category: "Ventures" as Category },
  { src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop", label: "Group Headquarters", category: "Enterprises" as Category },
  { src: "/cow.jpeg", label: "Farm Operations", category: "Ventures" as Category },
  // Adding duplicates just to demonstrate pagination (you can replace these with real images)
  { src: "/oil-mill.jpeg", label: "Palm Oil Mill", category: "Ventures" as Category },
  { src: "/pig3.jpeg", label: "Livestock Section", category: "Ventures" as Category },
  { src: "/plantation.jpeg", label: "Plantation Aerial", category: "Ventures" as Category },
  { src: "/yellow-garri.jpeg", label: "Garri Packaging", category: "Enterprises" as Category },
];

const CATEGORIES: Category[] = ["All", "Enterprises", "Ventures"];
const ITEMS_PER_PAGE = 6; // Set to 6 to show pagination clearly

export default function GalleryPage() {
  const [filter, setFilter] = useState<Category>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedImg, setSelectedImg] = useState<{ src: string; label: string } | null>(null);

  // Reset to page 1 when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const filtered = filter === "All"
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === filter);

  // Pagination Logic
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      {/* ── HERO ── */}
      <section className="pt-40 pb-16 bg-primary">
        <div className="max-w-5xl mx-auto px-6">
          <BlurFade delay={0.1} inView>
            <p className="text-secondary font-black uppercase tracking-[0.4em] text-[10px] mb-4">Visual Records</p>
            <h1 className="text-4xl lg:text-6xl font-bold text-white tracking-tighter leading-tight">
              Our <span className="italic text-secondary">Gallery.</span>
            </h1>
          </BlurFade>
        </div>
      </section>

      {/* ── FILTER BAR ── */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 py-5">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                  filter === cat
                    ? "bg-secondary text-white shadow-lg shadow-secondary/20 scale-105"
                    : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="hidden md:block text-[10px] text-gray-300 font-black uppercase tracking-widest">
            {filtered.length} visual assets
          </span>
        </div>
      </div>

      {/* ── MASONRY GRID ── */}
      <section className="py-16 min-h-[600px]">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={filter + currentPage} // Trigger animation on page/filter change
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "circOut" }}
              className="columns-1 md:columns-2 lg:columns-3 gap-6"
            >
              {paginatedItems.map((img, idx) => (
                <div
                  key={img.src}
                  className="break-inside-avoid mb-6 group relative rounded-[2rem] overflow-hidden cursor-pointer border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500"
                  onClick={() => setSelectedImg({ src: img.src, label: img.label })}
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* Category badge */}
                  <div className={`absolute top-5 left-5 text-white text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full z-10 shadow-lg ${
                    img.category === "Enterprises" ? "bg-secondary" : "bg-primary"
                  }`}>
                    {img.category}
                  </div>
                  {/* Premium Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-start justify-end p-8">
                    <motion.div 
                      initial={{ y: 10, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center shadow-lg">
                        <Maximize2 className="text-white" size={18} />
                      </div>
                      <span className="text-white text-xs font-black uppercase tracking-[0.2em]">
                        {img.label}
                      </span>
                    </motion.div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* ── PAGINATION CONTROLS ── */}
          {totalPages > 1 && (
            <div className="mt-16 flex items-center justify-center gap-4">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="w-12 h-12 rounded-2xl border border-gray-100 flex items-center justify-center text-primary disabled:opacity-20 disabled:cursor-not-allowed hover:bg-gray-50 transition-all"
              >
                <ChevronLeft size={20} />
              </button>
              
              <div className="flex items-center gap-2">
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-12 h-12 rounded-2xl text-xs font-black transition-all duration-300 ${
                      currentPage === i + 1
                        ? "bg-primary text-white shadow-xl scale-110"
                        : "bg-gray-50 text-gray-400 hover:bg-gray-100"
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="w-12 h-12 rounded-2xl border border-gray-100 flex items-center justify-center text-primary disabled:opacity-20 disabled:cursor-not-allowed hover:bg-gray-50 transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-24 text-gray-300 animate-pulse">
              <p className="text-[10px] font-black uppercase tracking-[0.4em]">No assets found in this sector</p>
            </div>
          )}
        </div>
      </section>

      {/* ── LIGHTBOX (Keep existing functionality) ── */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-10 right-10 text-white/50 hover:text-secondary transition-all hover:scale-110">
              <X size={40} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative max-w-5xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedImg.src} alt={selectedImg.label} className="max-w-full max-h-[75vh] rounded-[2rem] shadow-2xl border border-white/10 object-contain" />
              <div className="mt-8 text-center">
                <p className="text-secondary font-black uppercase tracking-[0.4em] text-[10px] mb-2">Visual Asset</p>
                <h3 className="text-white text-2xl font-bold italic tracking-tight">{selectedImg.label}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
}