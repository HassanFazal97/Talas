"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { urlFor } from "@/lib/sanity/image";
import type { BarberWork } from "@/types/barberWork";
import Lightbox from "./Lightbox";

const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "fade", label: "Fades" },
  { value: "design", label: "Designs" },
  { value: "beard", label: "Beard" },
  { value: "color", label: "Color" },
];

export default function GalleryGrid({ works }: { works: BarberWork[] }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "all"
      ? works
      : works.filter((w) => w.category === activeCategory);

  return (
    <div>
      {/* Category filter */}
      <div className="flex flex-wrap gap-1 mb-10">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`relative px-4 py-2 text-[10px] tracking-widest uppercase transition-colors ${
              activeCategory === cat.value
                ? "text-white"
                : "text-[#6b6b6b] hover:text-[#d4d4d4]"
            }`}
          >
            {cat.label}
            {activeCategory === cat.value && (
              <motion.div
                layoutId="gallery-filter"
                className="absolute bottom-0 left-4 right-4 h-px bg-white"
                transition={{ duration: 0.3 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Masonry-style grid */}
      <motion.div
        className="columns-2 md:columns-3 lg:columns-4 gap-3"
        layout
      >
        {filtered.map((work, i) => (
          <motion.div
            key={work._id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
            className="relative mb-3 break-inside-avoid cursor-pointer group overflow-hidden"
            onClick={() => setLightboxIndex(i)}
          >
            <motion.div layoutId={`gallery-img-${work._id}`}>
              <Image
                src={urlFor(work.image).width(600).url()}
                alt={work.title || "Barber work"}
                width={600}
                height={0}
                style={{ height: "auto", width: "100%" }}
                className="block transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </motion.div>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end p-3">
              {work.title && (
                <p className="text-white text-[10px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {work.title}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {lightboxIndex !== null && (
        <Lightbox
          works={filtered}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
