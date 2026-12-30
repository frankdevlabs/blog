import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'dossierTracker',
  type: 'object',
  title: 'Tracker',
  fields: [
    defineField({
      name: 'url',
      type: 'url',
      title: 'Adres van de tracker',
      description: 'De repository op GitHub die dit dossier volgt.',
    }),
    defineField({
      name: 'comparedOn',
      type: 'date',
      title: 'Laatst vergeleken op',
    }),
    defineField({
      name: 'commit',
      type: 'string',
      title: 'Versie van de tracker bij die vergelijking',
      description: 'De commit. De routine vult dit in.',
    }),
  ],
})
