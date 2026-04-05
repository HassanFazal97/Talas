export type BarberCategory = "fade" | "design" | "beard" | "color";

export interface BarberWork {
  _id: string;
  title?: string;
  image: {
    asset: { _ref: string; _type: string };
    alt?: string;
  };
  category: BarberCategory;
  featured: boolean;
  publishedAt: string;
}
