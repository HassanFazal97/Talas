"use client";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { useEffect } from "react";
import { urlFor } from "@/lib/sanity/image";
import type { BarberWork } from "@/types/barberWork";

interface LightboxProps {
  works: BarberWork[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ works, currentIndex, onClose, onNavigate }: LightboxProps) {
  const current = works[currentIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && currentIndex > 0) onNavigate(currentIndex - 1);
      if (e.key === "ArrowRight" && currentIndex < works.length - 1) onNavigate(currentIndex + 1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [currentIndex, works.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Close */}
        <button
          className="absolute top-6 right-6 text-[#6b6b6b] hover:text-white text-[11px] tracking-widest uppercase z-10"
          onClick={onClose}
        >
          Close
        </button>

        {/* Counter */}
        <div className="absolute top-6 left-6 text-[#6b6b6b] text-[10px] tracking-widest uppercase">
          {currentIndex + 1} / {works.length}
        </div>

        {/* Image */}
        <motion.div
          layoutId={`gallery-img-${current._id}`}
          className="relative max-h-[85vh] max-w-[85vw]"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={urlFor(current.image).height(900).url()}
            alt={current.title || "Barber work"}
            width={600}
            height={900}
            className="object-contain max-h-[85vh] w-auto"
            style={{ maxHeight: "85vh" }}
            priority
          />
        </motion.div>

        {/* Navigation */}
        {currentIndex > 0 && (
          <button
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-[#6b6b6b] hover:text-white text-[11px] tracking-widest uppercase transition-colors"
            onClick={(e) => { e.stopPropagation(); onNavigate(currentIndex - 1); }}
          >
            ← Prev
          </button>
        )}
        {currentIndex < works.length - 1 && (
          <button
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-[#6b6b6b] hover:text-white text-[11px] tracking-widest uppercase transition-colors"
            onClick={(e) => { e.stopPropagation(); onNavigate(currentIndex + 1); }}
          >
            Next →
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
