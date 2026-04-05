"use client";

import { motion } from "motion/react";
import Link from "next/link";

interface HeroProps {
  headline?: string;
  subline?: string;
}

export default function Hero({ headline = "TALAS", subline = "Clothing & Culture" }: HeroProps) {
  const letters = headline.split("");

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.3 },
    },
  };

  const letterVariant = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: "easeOut" as const },
    },
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 60%, #1f1f1f 0%, #0a0a0a 70%)",
        }}
      />

      {/* Thin horizontal rule */}
      <motion.div
        className="absolute top-1/2 left-0 right-0 h-px bg-[#1c1c1c]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ transformOrigin: "left" }}
      />

      <div className="relative z-10 text-center px-6">
        {/* Brand name */}
        <motion.div
          className="overflow-hidden mb-6"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <div className="flex items-center justify-center gap-[0.05em]">
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                className="font-display text-[18vw] md:text-[16vw] leading-none text-white tracking-[0.15em] inline-block"
                variants={letterVariant}
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Subline */}
        <motion.p
          className="text-[#6b6b6b] text-xs md:text-sm tracking-[0.5em] uppercase mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          {subline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <Link
            href="/shop"
            className="h-12 px-10 bg-white text-black text-[11px] tracking-widest uppercase inline-flex items-center hover:bg-[#d4d4d4] transition-colors"
          >
            Shop the Drop
          </Link>
          <Link
            href="/barbershop"
            className="h-12 px-10 border border-[#2a2a2a] text-[#d4d4d4] text-[11px] tracking-widest uppercase inline-flex items-center hover:border-white hover:text-white transition-colors"
          >
            View Work
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <motion.div
          className="w-px h-10 bg-[#2a2a2a]"
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
        <span className="text-[#6b6b6b] text-[9px] tracking-widest uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}
