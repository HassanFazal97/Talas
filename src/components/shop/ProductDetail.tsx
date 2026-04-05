"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { useCartStore } from "@/store/cart";
import { urlFor } from "@/lib/sanity/image";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product";
import Button from "@/components/ui/Button";

export default function ProductDetail({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem, openCart } = useCartStore();

  const handleAddToCart = () => {
    if (!selectedSize) return;
    const imageUrl = product.images?.[0]
      ? urlFor(product.images[0]).width(400).url()
      : "";

    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      stripePriceId: product.stripePriceId,
      imageUrl,
      size: selectedSize,
      quantity: 1,
      slug: product.slug.current,
    });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      openCart();
    }, 800);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
      {/* Images */}
      <div>
        <div className="relative aspect-[4/5] bg-[#141414] overflow-hidden mb-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0"
            >
              {product.images?.[activeImage] && (
                <Image
                  src={urlFor(product.images[activeImage]).width(900).height(1125).url()}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        {product.images?.length > 1 && (
          <div className="flex gap-2">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`relative w-16 h-20 bg-[#141414] overflow-hidden flex-shrink-0 transition-opacity ${
                  activeImage === i ? "opacity-100 ring-1 ring-white" : "opacity-40 hover:opacity-70"
                }`}
              >
                <Image
                  src={urlFor(img).width(128).url()}
                  alt={`View ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mb-3 capitalize">
            {product.category}
          </p>
          <h1 className="font-display text-4xl md:text-5xl text-white tracking-wider mb-4">
            {product.name}
          </h1>
          <p className="text-white text-lg tracking-wider mb-8">
            {formatPrice(product.price)}
          </p>

          {product.description && (
            <p className="text-[#d4d4d4] text-sm leading-relaxed mb-8">
              {product.description}
            </p>
          )}

          {/* Size picker */}
          {product.sizes?.length > 0 && (
            <div className="mb-8">
              <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mb-3">
                Size {selectedSize ? `— ${selectedSize}` : ""}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-9 px-4 text-[10px] tracking-widest uppercase transition-colors ${
                      selectedSize === size
                        ? "bg-white text-black"
                        : "border border-[#2a2a2a] text-[#d4d4d4] hover:border-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.inStock ? (
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={handleAddToCart}
              disabled={product.sizes?.length > 0 && !selectedSize}
            >
              {added ? "Added to Cart ✓" : "Add to Cart"}
            </Button>
          ) : (
            <Button variant="secondary" size="lg" className="w-full" disabled>
              Sold Out
            </Button>
          )}

          {product.sizes?.length > 0 && !selectedSize && product.inStock && (
            <p className="text-[#6b6b6b] text-[10px] tracking-wider uppercase text-center mt-3">
              Please select a size
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
