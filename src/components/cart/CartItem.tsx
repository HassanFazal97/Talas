"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import type { CartItem as CartItemType } from "@/types/cart";

export default function CartItem({ item }: { item: CartItemType }) {
  const { removeItem, updateQuantity } = useCartStore();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
      className="flex gap-4 py-5 border-b border-[#2a2a2a]"
    >
      <div className="relative w-20 h-24 flex-shrink-0 bg-[#141414] overflow-hidden">
        {item.imageUrl && (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white text-xs tracking-widest uppercase truncate">{item.name}</p>
        <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mt-1">
          Size: {item.size}
        </p>
        <div className="flex items-center gap-3 mt-3">
          <button
            onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
            className="w-6 h-6 flex items-center justify-center text-[#6b6b6b] hover:text-white transition-colors border border-[#2a2a2a] text-xs"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="text-white text-xs w-4 text-center">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
            className="w-6 h-6 flex items-center justify-center text-[#6b6b6b] hover:text-white transition-colors border border-[#2a2a2a] text-xs"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>
      <div className="flex flex-col items-end justify-between">
        <p className="text-white text-xs tracking-widest">
          {formatPrice(item.price * item.quantity)}
        </p>
        <button
          onClick={() => removeItem(item.productId, item.size)}
          className="text-[#6b6b6b] hover:text-white text-[10px] tracking-widest uppercase transition-colors"
        >
          Remove
        </button>
      </div>
    </motion.div>
  );
}
