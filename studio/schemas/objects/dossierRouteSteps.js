import { defineField, defineType } from 'sanity'
import { ROUTE_STEPS, STEP_STATES } from '../dossierOptions'

export default defineType({
  name: 'dossierRouteSteps',
  type: 'object',
  title: 'Stappen van voorstel tot wet',
  fields: ROUTE_STEPS.map(({ name, title }) =>
    defineField({
      name,
      type: 'string',
      title,
      options: { list: STEP_STATES, layout: 'radio', direction: 'horizontal' },
      initialValue: 'open',
    }),
  ),
})
