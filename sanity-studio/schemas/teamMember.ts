import { defineType, defineField } from "sanity";

export const teamMember = defineType({
  name: "teamMember",
  title: "Team Member",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string", description: "e.g. 'DDS, Cosmetic Lead'" }),
    defineField({ name: "bio", type: "text", rows: 5 }),
    defineField({
      name: "credentials",
      type: "array",
      of: [{ type: "string" }],
      description: "e.g. ['UCSF DDS', 'Invisalign Diamond']",
    }),
    defineField({ name: "photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});