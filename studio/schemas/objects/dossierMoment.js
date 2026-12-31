import { defineField, defineType } from 'sanity'
import { CERTAINTIES, PRECISIONS, titleOf } from '../dossierOptions'

export default defineType({
  name: 'dossierMoment',
  type: 'object',
  title: 'Moment',
  fields: [
    defineField({
      name: 'date',
      type: 'date',
      title: 'Datum',
      description:
        'Bepaalt de volgorde en of het moment voorbij is. Bij een maand of kwartaal: kies de laatste dag ervan.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'precision',
      type: 'string',
      title: 'Hoe precies is de datum?',
      description:
        'De website schrijft de datum zo uit: "2 december 2027", "Februari 2027" of "Tweede kwartaal 2027".',
      options: { list: PRECISIONS, layout: 'radio', direction: 'horizontal' },
      initialValue: 'day',
    }),
    defineField({
      name: 'label',
      type: 'string',
      title: 'Eigen schrijfwijze van de datum',
      description:
        'Alleen invullen als dag, maand of kwartaal niet past, zoals "Voorjaar 2027" of "15 en 16 maart 2027".',
    }),
    defineField({
      name: 'certainty',
      type: 'string',
      title: 'Zekerheid',
      options: { list: CERTAINTIES, layout: 'radio', direction: 'horizontal' },
      initialValue: 'confirmed',
    }),
    defineField({
      name: 'text',
      type: 'text',
      title: 'Wat gebeurt er?',
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'links',
      type: 'array',
      title: 'Links bij dit moment',
      description:
        'Voor een moment waar de lezer iets mee kan, zoals het document en het reactieformulier van een consultatie. De website toont ze onder de tekst in de tijdlijn.',
      of: [{ type: 'dossierSource' }],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: 'isNext',
      type: 'boolean',
      title: 'Volgende stap',
      description:
        'Dit moment staat als volgende stap op de kaart. Hooguit één moment per dossier.',
      initialValue: false,
    }),
    defineField({
      name: 'isMilestone',
      type: 'boolean',
      title: 'Toon bij "Wanneer geldt wat"',
      description: 'Voor een datum waarop een deel van de wet gaat gelden.',
      initialValue: false,
      hidden: ({ document }) => !document || document.kind !== 'law',
    }),
  ],
  preview: {
    select: {
      date: 'date',
      label: 'label',
      text: 'text',
      certainty: 'certainty',
      isNext: 'isNext',
    },
    prepare({ date, label, text, certainty, isNext }) {
      const notes = [
        label || date,
        certainty && certainty !== 'confirmed' ? titleOf(CERTAINTIES, certainty) : null,
        isNext ? 'volgende stap' : null,
      ]
      return { title: text, subtitle: notes.filter(Boolean).join(' · ') }
    },
  },
})
