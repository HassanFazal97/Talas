import { groq } from "next-sanity";

export const allProductsQuery = groq`
  *[_type == "product"] | order(_createdAt desc) {
    _id, name, slug, price, images, category, sizes, inStock, featured, stripePriceId
  }
`;

export const productsByCategory = groq`
  *[_type == "product" && category == $category] | order(_createdAt desc) {
    _id, name, slug, price, images, category, sizes, inStock, featured, stripePriceId
  }
`;

export const featuredProductsQuery = groq`
  *[_type == "product" && featured == true] | order(_createdAt desc) [0..3] {
    _id, name, slug, price, images, category, sizes, inStock, featured, stripePriceId
  }
`;

export const productBySlugQuery = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id, name, slug, description, price, images, category, sizes,
    inStock, featured, stripePriceId, stripeProductId
  }
`;

export const allBarberWorkQuery = groq`
  *[_type == "barberWork"] | order(publishedAt desc) {
    _id, title, image, category, featured, publishedAt
  }
`;

export const featuredBarberWorkQuery = groq`
  *[_type == "barberWork" && featured == true] | order(publishedAt desc) [0..5] {
    _id, title, image, category, featured, publishedAt
  }
`;

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    bookingUrl, instagramHandle, reelUrls,
    heroHeadline, heroSubline, seoTitle, seoDescription
  }
`;
