import { safeFetch } from "@/lib/sanity/safe-fetch";
import { allProductsQuery } from "@/lib/sanity/queries";
import type { Product } from "@/types/product";
import ProductGrid from "@/components/shop/ProductGrid";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop — TALAS",
  description: "Browse the Talas clothing collection.",
};

export const revalidate = 60;

export default async function ShopPage() {
  const products: Product[] = await safeFetch(allProductsQuery, undefined, []);

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <ScrollReveal className="mb-16">
          <p className="text-[#6b6b6b] text-[10px] tracking-widest uppercase mb-3">
            Talas Collection
          </p>
          <h1 className="font-display text-5xl md:text-7xl text-white tracking-wider">
            Shop
          </h1>
        </ScrollReveal>

        <ProductGrid products={products} />
      </div>
    </div>
  );
}
