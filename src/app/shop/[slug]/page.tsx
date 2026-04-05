import { safeFetch } from "@/lib/sanity/safe-fetch";
import { productBySlugQuery, allProductsQuery } from "@/lib/sanity/queries";
import type { Product } from "@/types/product";
import ProductDetail from "@/components/shop/ProductDetail";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { formatPrice } from "@/lib/utils";

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const products: Product[] = await safeFetch(allProductsQuery, undefined, []);
    return products.map((p) => ({ slug: p.slug.current }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await safeFetch<Product | null>(productBySlugQuery, { slug }, null);
  if (!product) return {};
  return {
    title: `${product.name} — TALAS`,
    description: product.description || `${product.name} — ${formatPrice(product.price)}`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await safeFetch<Product | null>(productBySlugQuery, { slug }, null);

  if (!product) notFound();

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <ProductDetail product={product} />
      </div>
    </div>
  );
}
