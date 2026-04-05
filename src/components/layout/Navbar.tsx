"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cart";

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();
  const backdropOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const openCart = useCartStore((s) => s.openCart);
  const totalItems = useCartStore((s) => s.totalItems);

  useEffect(() => setMounted(true), []);

  const itemCount = mounted ? totalItems() : 0;

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 h-16"
    >
      <motion.div
        className="absolute inset-0 border-b border-[#2a2a2a]"
        style={{
          opacity: backdropOpacity,
          backgroundColor: "rgba(10, 10, 10, 0.92)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      />
      <Link
        href="/"
        className="relative z-10 font-display text-xl tracking-[0.3em] text-white uppercase"
      >
        TALAS
      </Link>

      <div className="relative z-10 flex items-center gap-8">
        <Link
          href="/shop"
          className="text-[11px] tracking-widest uppercase text-[#d4d4d4] hover:text-white transition-colors"
        >
          Shop
        </Link>
        <Link
          href="/barbershop"
          className="text-[11px] tracking-widest uppercase text-[#d4d4d4] hover:text-white transition-colors"
        >
          Barbershop
        </Link>
        <Link
          href="/booking"
          className="text-[11px] tracking-widest uppercase text-[#d4d4d4] hover:text-white transition-colors"
        >
          Book a Cut
        </Link>
        <button
          onClick={openCart}
          className="relative text-[11px] tracking-widest uppercase text-[#d4d4d4] hover:text-white transition-colors cursor-pointer"
          aria-label="Open cart"
        >
          Cart
          {itemCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-3 w-4 h-4 rounded-full bg-white text-black text-[9px] flex items-center justify-center font-sans font-medium"
            >
              {itemCount}
            </motion.span>
          )}
        </button>
      </div>
    </motion.nav>
  );
}
