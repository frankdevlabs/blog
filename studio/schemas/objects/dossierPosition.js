import { defineField, defineType } from 'sanity'
import { POSITION_LABELS, titleOf } from '../dossierOptions'

export default defineType({
  name: 'dossierPosition',
  type: 'object',
  title: 'Tekst met label',
  fields: [
    defineField({
      name: 'label',
      type: 'string',
      title: 'Label',
      description:
        'Zegt wat de tekst is: de oude regel, de wet van nu of een standpunt. De website toont geldend recht zwaarder dan een plan.',
      options: { list: POSITION_LABELS },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      type: 'date',
      title: 'Geldt vanaf',
      description: 'Zonder datum staat er "Dit geldt later" boven de tekst.',
      hidden: ({ parent }) => !parent || parent.label !== 'upcoming',
    }),
    defineField({
      name: 'text',
      type: 'text',
      title: 'Tekst',
      description: 'De essentie in één of twee zinnen. Het detail staat in de tracker.',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { label: 'label', text: 'text' },
    prepare({ label, text }) {
      return { title: titleOf(POSITION_LABELS, label) || 'Nog geen label', subtitle: text }
    },
  },
})
