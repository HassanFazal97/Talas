import { defineField, defineType } from "sanity";

export const barberWork = defineType({
  name: "barberWork",
  title: "Barber Work",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Caption (optional)",
      type: "string",
    }),
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", title: "Alt Text", type: "string" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Fade", value: "fade" },
          { title: "Design", value: "design" },
          { title: "Beard", value: "beard" },
          { title: "Color", value: "color" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "featured",
      title: "Featured on Homepage",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "publishedAt",
      title: "Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: { title: "title", media: "image", category: "category" },
    prepare({ title, media, category }) {
      return { title: title || "Untitled", media, subtitle: category };
    },
  },
});
