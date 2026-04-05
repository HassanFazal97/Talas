import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "heroHeadline",
      title: "Hero Headline",
      type: "string",
      initialValue: "TALAS",
    }),
    defineField({
      name: "heroSubline",
      title: "Hero Subline",
      type: "string",
      initialValue: "Clothing & Culture",
    }),
    defineField({
      name: "bookingUrl",
      title: "Booking URL",
      type: "url",
      description: "External link for haircut bookings (Booksy, Square, etc.)",
    }),
    defineField({
      name: "instagramHandle",
      title: "Instagram Handle",
      type: "string",
      initialValue: "coldcutzjay",
    }),
    defineField({
      name: "reelUrls",
      title: "Instagram Reel URLs",
      description: "Add 6–8 public reel URLs to feature on the homepage",
      type: "array",
      of: [{ type: "url" }],
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
      initialValue: "TALAS — Clothing & Culture by coldcutzjay",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      rows: 2,
      initialValue: "Shop the Talas clothing collection. Fresh cuts and fresh drip by @coldcutzjay.",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site Settings" };
    },
  },
});
