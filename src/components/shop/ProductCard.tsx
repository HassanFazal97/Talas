"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/lib/sanity/image";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  const imageUrl = product.images?.[0]
    ? urlFor(product.images[0]).width(600).height(750).url()
    : null;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className="group relative"
    >
      <Link href={`/shop/${product.slug.current}`} className="block">
        <div className="relative aspect-[4/5] bg-[#141414] overflow-hidden mb-4">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-[#6b6b6b] text-[10px] tracking-widest uppercase">
                Sold Out
              </span>
            </div>
          )}
          <motion.div
            className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5"
          >
            <span className="text-white text-[10px] tracking-widest uppercase border-b border-white pb-0.5">
              View Details
            </span>
          </motion.div>
          {product.featured && (
            <div className="absolute top-3 left-3 bg-white px-2 py-0.5">
              <span className="text-black text-[9px] tracking-widest uppercase">New</span>
            </div>
          )}
        </div>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white text-xs tracking-widest uppercase">{product.name}</p>
            <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mt-1 capitalize">
              {product.category}
            </p>
          </div>
          <p className="text-[#d4d4d4] text-xs tracking-wider flex-shrink-0 ml-4">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
