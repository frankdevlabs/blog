import { MdMenuBook } from 'react-icons/md'
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'term',
  type: 'document',
  title: 'Begrip',
  icon: MdMenuBook,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Begrip',
      description: 'Het woord zoals het in de tekst staat, zoals "Raad" of "trialoog".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'variants',
      type: 'array',
      title: 'Andere schrijfwijzen',
      description:
        'Zoals "Europees Parlement" naast "Parlement". De uitleg verschijnt ook bij deze woorden.',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'explanation',
      type: 'text',
      title: 'Uitleg',
      description:
        "Eén of twee zinnen in gewone taal. Dossierpagina's en artikelen tonen de uitleg waar het woord valt.",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
  ],
  orderings: [
    { name: 'titleAsc', title: 'Alfabetisch', by: [{ field: 'title', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'explanation' },
  },
})
