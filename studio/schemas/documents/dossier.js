import { MdGavel } from 'react-icons/md'
import { defineField, defineType } from 'sanity'
import { KINDS, STATUSES, titleOf } from '../dossierOptions'
import { checkKeyPoints, checkTimeline } from '../dossierRules'

// One dossier feeds the card on the homepage, the page /dossiers/<slug>/ and the sidebar of the
// articles on the same topic. A part of the page without content is not shown, so a new dossier
// can start with the card and grow later.
export default defineType({
  name: 'dossier',
  type: 'document',
  title: 'Dossier',
  icon: MdGavel,
  groups: [
    { name: 'identity', title: 'Identiteit', default: true },
    { name: 'card', title: 'Kaart' },
    { name: 'page', title: 'Pagina' },
    { name: 'admin', title: 'Beheer' },
  ],
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Naam',
      description: 'De korte naam, zoals "AI-omnibus".',
      group: 'identity',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Adres',
      description:
        'Het laatste deel van het adres: /dossiers/<adres>/. Verander het niet meer na publicatie.',
      group: 'identity',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'kind',
      type: 'string',
      title: 'Soort',
      description:
        'Bepaalt de vorm van de pagina. Een voorstel toont de zes stappen van voorstel tot wet, een wet toont wanneer wat gaat gelden. Wordt een voorstel wet, dan zet je dit om.',
      group: 'identity',
      options: { list: KINDS, layout: 'radio', direction: 'horizontal' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'officialId',
      type: 'string',
      title: 'Officiële aanduiding',
      description: 'Het procedurenummer of het nummer van de verordening, zoals "2026/0139 (COD)".',
      group: 'identity',
    }),
    defineField({
      name: 'topics',
      type: 'array',
      title: 'Onderwerpen',
      description: 'Artikelen met een van deze categorieën tonen het dossier in hun zijbalk.',
      group: 'identity',
      of: [{ type: 'reference', to: { type: 'category' } }],
    }),
    defineField({
      name: 'related',
      type: 'array',
      title: 'Verwante dossiers',
      group: 'identity',
      of: [{ type: 'reference', to: { type: 'dossier' } }],
    }),
    defineField({
      name: 'showOnHomepage',
      type: 'boolean',
      title: 'Toon op de homepage',
      description: 'Het overzicht /dossiers/ toont altijd alle gepubliceerde dossiers.',
      group: 'identity',
      initialValue: true,
    }),
    defineField({
      name: 'order',
      type: 'number',
      title: 'Volgorde',
      description: 'Een lager getal staat hoger op de homepage en in het overzicht.',
      group: 'identity',
    }),

    defineField({
      name: 'status',
      type: 'string',
      title: 'Status',
      group: 'card',
      options: { list: STATUSES },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'summary',
      type: 'text',
      title: 'Samenvatting',
      description: 'Eén zin over wat de wet regelt.',
      group: 'card',
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'nextStepText',
      type: 'string',
      title: 'Volgende stap zonder datum',
      description:
        'Alleen gebruikt als geen moment in de tijdlijn het vinkje "Volgende stap" heeft. Bijvoorbeeld: "Nog geen datum bekend".',
      group: 'card',
    }),

    defineField({
      name: 'seoTitle',
      type: 'string',
      title: 'Titel van de pagina',
      description: 'De kop boven de pagina en de titel in zoekmachines.',
      group: 'page',
    }),
    defineField({
      name: 'seoDescription',
      type: 'text',
      title: 'Beschrijving voor zoekmachines',
      group: 'page',
      rows: 2,
    }),
    defineField({
      name: 'lead',
      type: 'text',
      title: 'Inleiding',
      group: 'page',
      rows: 3,
    }),
    defineField({
      name: 'routeHeading',
      type: 'string',
      title: 'Waar staat het: kop',
      description: 'Zoals "Het wachten is op het Parlement".',
      group: 'page',
    }),
    defineField({
      name: 'routeExplanation',
      type: 'text',
      title: 'Waar staat het: uitleg',
      description: 'Leg in gewone woorden uit wie nu aan zet is en wat er daarna moet gebeuren.',
      group: 'page',
      rows: 4,
    }),
    defineField({
      name: 'routeSteps',
      type: 'dossierRouteSteps',
      title: 'Waar staat het: de zes stappen',
      description:
        'Alleen voor een voorstel. Bij een wet vink je in de tijdlijn aan welke data bij "Wanneer geldt wat" horen.',
      group: 'page',
      hidden: ({ document }) => !document || document.kind !== 'proposal',
    }),
    defineField({
      name: 'keyPoints',
      type: 'array',
      title: 'In het kort',
      description: 'Twee tot vier punten met de conclusie.',
      group: 'page',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule.custom(checkKeyPoints),
    }),
    defineField({
      name: 'audiences',
      type: 'array',
      title: 'Wat betekent dit voor jou',
      description: 'Een tekst per doelgroep. Welke doelgroepen dat zijn, kies je per dossier.',
      group: 'page',
      of: [{ type: 'dossierAudience' }],
    }),
    defineField({
      name: 'changesHeading',
      type: 'string',
      title: 'Wat verandert er: kop',
      description: 'Zoals "Wat verandert er?" of "Wat is er veranderd?".',
      group: 'page',
    }),
    defineField({
      name: 'changesIntro',
      type: 'text',
      title: 'Wat verandert er: inleiding',
      description: 'Zeg wat de lezer per onderwerp te zien krijgt en wat al geldt.',
      group: 'page',
      rows: 3,
    }),
    defineField({
      name: 'changes',
      type: 'array',
      title: 'Wat verandert er: onderwerpen',
      group: 'page',
      of: [{ type: 'dossierTopic' }],
    }),
    defineField({
      name: 'timeline',
      type: 'array',
      title: 'Tijdlijn',
      description:
        'Alle data van het dossier staan hier, en nergens anders. De website zet ze op volgorde en rekent zelf uit wat voorbij is.',
      group: 'page',
      of: [{ type: 'dossierMoment' }],
      validation: (Rule) => Rule.custom(checkTimeline),
    }),
    defineField({
      name: 'body',
      type: 'bodyPortableText',
      title: 'Vrije tekst',
      description: 'Optioneel, voor wat nergens anders past. Noten werken zoals in artikelen.',
      group: 'page',
    }),
    defineField({
      name: 'articles',
      type: 'array',
      title: 'Artikelen over dit dossier',
      group: 'page',
      of: [{ type: 'reference', to: { type: 'post' } }],
    }),
    defineField({
      name: 'sources',
      type: 'array',
      title: 'Bronnen',
      group: 'page',
      of: [{ type: 'dossierSource' }],
      validation: (Rule) => Rule.required().min(1),
    }),

    defineField({
      name: 'updatedOn',
      type: 'date',
      title: 'Bijgewerkt op',
      description: 'De dag waarop je de inhoud voor het laatst hebt nagelopen. Staat op de pagina.',
      group: 'admin',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tracker',
      type: 'dossierTracker',
      title: 'Vergeleken met de tracker',
      group: 'admin',
    }),
    defineField({
      name: 'proposalNote',
      type: 'text',
      title: 'Notitie bij het concept',
      description:
        'De routine schrijft hier wat er in de tracker veranderde en waar dat staat. Na publicatie is dit veld via de API openbaar leesbaar: zet er niets in dat niet openbaar mag zijn.',
      group: 'admin',
      rows: 6,
    }),
  ],
  orderings: [
    {
      name: 'orderAsc',
      title: 'Volgorde op de website',
      by: [
        { field: 'order', direction: 'asc' },
        { field: 'title', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: { title: 'title', status: 'status', updatedOn: 'updatedOn' },
    prepare({ title, status, updatedOn }) {
      const notes = [titleOf(STATUSES, status), updatedOn ? `bijgewerkt op ${updatedOn}` : null]
      return { title, subtitle: notes.filter(Boolean).join(' · ') }
    },
  },
})
