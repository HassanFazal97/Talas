export type ProductCategory = "tops" | "bottoms" | "headwear" | "accessories";

export interface Product {
  _id: string;
  name: string;
  slug: { current: string };
  description: string;
  price: number;
  stripePriceId: string;
  stripeProductId: string;
  images: SanityImage[];
  category: ProductCategory;
  sizes: string[];
  inStock: boolean;
  featured: boolean;
  _createdAt: string;
}

export interface SanityImage {
  _key: string;
  asset: {
    _ref: string;
    _type: string;
  };
  alt?: string;
}
