import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'dossierAudience',
  type: 'object',
  title: 'Doelgroep',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Doelgroep',
      description: 'Zoals "Marketeer", "Privacyjurist" of "Softwaremaker".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'text',
      type: 'text',
      title: 'Wat betekent dit voor deze doelgroep?',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'text' },
  },
})
