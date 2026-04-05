"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "tops", label: "Tops" },
  { value: "bottoms", label: "Bottoms" },
  { value: "headwear", label: "Headwear" },
  { value: "accessories", label: "Accessories" },
];

interface ProductFilterProps {
  active: string;
  onChange: (value: string) => void;
}

export default function ProductFilter({ active, onChange }: ProductFilterProps) {
  return (
    <div className="flex flex-wrap gap-1">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.value}
          onClick={() => onChange(cat.value)}
          className={cn(
            "relative px-4 py-2 text-[10px] tracking-widest uppercase transition-colors",
            active === cat.value ? "text-white" : "text-[#6b6b6b] hover:text-[#d4d4d4]"
          )}
        >
          {cat.label}
          {active === cat.value && (
            <motion.div
              layoutId="filter-indicator"
              className="absolute bottom-0 left-4 right-4 h-px bg-white"
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
