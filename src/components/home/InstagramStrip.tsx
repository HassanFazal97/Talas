"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import ReelEmbed from "@/components/instagram/ReelEmbed";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface ReelData {
  url: string;
  html?: string;
}

interface InstagramStripProps {
  reels: ReelData[];
  handle?: string;
}

export default function InstagramStrip({ reels, handle = "coldcutzjay" }: InstagramStripProps) {
  const constraintsRef = useRef<HTMLDivElement>(null);

  if (reels.length === 0) return null;

  return (
    <section className="py-24 border-t border-[#2a2a2a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-10">
        <ScrollReveal className="flex items-end justify-between">
          <div>
            <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mb-3">
              Instagram
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-white tracking-wider">
              @{handle}
            </h2>
          </div>
          <a
            href={`https://instagram.com/${handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] tracking-widest uppercase text-[#6b6b6b] hover:text-white transition-colors border-b border-[#2a2a2a] hover:border-white pb-0.5"
          >
            Follow
          </a>
        </ScrollReveal>
      </div>

      <div ref={constraintsRef} className="overflow-hidden">
        <motion.div
          className="flex gap-4 px-6 md:px-10 cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={constraintsRef}
          dragElastic={0.1}
          whileDrag={{ cursor: "grabbing" }}
        >
          {reels.map((reel, i) => (
            <ReelEmbed key={i} url={reel.url} html={reel.html} />
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-6">
        <p className="text-[#6b6b6b] text-[9px] tracking-widest uppercase">
          Drag to explore →
        </p>
      </div>
    </section>
  );
}
