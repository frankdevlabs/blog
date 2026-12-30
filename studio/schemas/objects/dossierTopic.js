import { defineField, defineType } from 'sanity'
import { checkPositions } from '../dossierRules'

export default defineType({
  name: 'dossierTopic',
  type: 'object',
  title: 'Onderwerp',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Onderwerp',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'href',
      type: 'url',
      title: 'Link naar de wetteksten',
      description: 'De pagina in de tracker met het detail over dit onderwerp.',
    }),
    defineField({
      name: 'positions',
      type: 'array',
      title: 'Teksten',
      description:
        'Eerst de huidige of de oude regel, daarna de nieuwe regel of de standpunten. De volgorde hier is de volgorde op de pagina.',
      of: [{ type: 'dossierPosition' }],
      validation: (Rule) => Rule.custom(checkPositions),
    }),
  ],
  preview: {
    select: { title: 'title', positions: 'positions' },
    prepare({ title, positions }) {
      const count = (positions || []).length
      return { title, subtitle: `${count} ${count === 1 ? 'tekst' : 'teksten'}` }
    },
  },
})
