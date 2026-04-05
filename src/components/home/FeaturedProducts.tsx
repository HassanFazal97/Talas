import Link from "next/link";
import type { Product } from "@/types/product";
import ProductCard from "@/components/shop/ProductCard";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function FeaturedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section className="py-24 border-t border-[#2a2a2a]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <ScrollReveal className="flex items-end justify-between mb-14">
          <div>
            <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mb-3">
              New Arrivals
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-white tracking-wider">
              Featured
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-[11px] tracking-widest uppercase text-[#6b6b6b] hover:text-white transition-colors border-b border-[#2a2a2a] hover:border-white pb-0.5"
          >
            View All
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10">
          {products.map((product, i) => (
            <ScrollReveal key={product._id} delay={i * 0.1}>
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
