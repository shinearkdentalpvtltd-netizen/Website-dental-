import { defineType, defineField } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  // Singleton — create one and only one of these.
  fields: [
    defineField({
      name: "title",
      type: "string",
      initialValue: "Site Settings",
      readOnly: true,
    }),
    defineField({
      name: "hero",
      title: "Home Hero",
      type: "object",
      fields: [
        defineField({ name: "badge", type: "string", title: "Badge text" }),
        defineField({ name: "headline", type: "string", title: "Headline" }),
        defineField({
          name: "headlineAccent",
          type: "string",
          title: "Accent word(s)",
          description: "Italic / gradient portion of the headline.",
        }),
        defineField({ name: "subhead", type: "text", rows: 3, title: "Subhead" }),
        defineField({ name: "primaryCtaLabel", type: "string" }),
        defineField({ name: "secondaryCtaLabel", type: "string" }),
      ],
    }),
    defineField({
      name: "contact",
      title: "Contact info",
      type: "object",
      fields: [
        defineField({ name: "phone", type: "string" }),
        defineField({ name: "email", type: "string" }),
        defineField({ name: "address", type: "text", rows: 2 }),
        defineField({ name: "bookingUrl", type: "url" }),
        defineField({
          name: "hours",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                { name: "day", type: "string" },
                { name: "hours", type: "string" },
              ],
            },
          ],
        }),
      ],
    }),
  ],
  preview: { select: { title: "title" } },
});