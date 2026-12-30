import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'dossierSource',
  type: 'object',
  title: 'Bron',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Titel',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'href',
      type: 'url',
      title: 'Link',
      description: 'Bij voorkeur de officiële bron. De tracker op GitHub mag erbij staan.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'href' },
  },
})
