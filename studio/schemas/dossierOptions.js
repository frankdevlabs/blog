// The fixed lists of a dossier. The website shows the titles, the documents store the values, so a
// title can be reworded here without touching the content.

export const KINDS = [
  { title: 'Voorstel', value: 'proposal' },
  { title: 'Aangenomen wet', value: 'law' },
]

export const STATUSES = [
  { title: 'Voorstel, nog geen wet', value: 'proposal' },
  { title: 'Akkoord, nog geen wet', value: 'agreed' },
  { title: 'Wet, geldt deels', value: 'lawPartly' },
  { title: 'Wet, van kracht', value: 'law' },
]

// Whether a text is law today or only a plan follows from its label: `current` is the law of today,
// `upcoming` is law that applies later, the last three are positions and not law.
export const POSITION_LABELS = [
  { title: 'Zo was het', value: 'before' },
  { title: 'Dit geldt nu', value: 'current' },
  { title: 'Dit geldt vanaf een datum', value: 'upcoming' },
  { title: 'Dit wil de Commissie, nog geen wet', value: 'commission' },
  { title: 'Dit wil de Raad, nog geen wet', value: 'council' },
  { title: 'Dit wil het Parlement, nog geen wet', value: 'parliament' },
]

export const CERTAINTIES = [
  { title: 'Bevestigd', value: 'confirmed' },
  { title: 'Voorlopig', value: 'provisional' },
  { title: 'Gemeld, niet bevestigd', value: 'reported' },
]

export const PRECISIONS = [
  { title: 'Dag', value: 'day' },
  { title: 'Maand', value: 'month' },
  { title: 'Kwartaal', value: 'quarter' },
]

// The six steps from proposal to law, in the order of the route on the page.
export const ROUTE_STEPS = [
  { title: 'Voorstel', name: 'proposal' },
  { title: 'Positie Raad', name: 'council' },
  { title: 'Positie Parlement', name: 'parliament' },
  { title: 'Onderhandeling', name: 'negotiation' },
  { title: 'Vastgesteld', name: 'adopted' },
  { title: 'Van toepassing', name: 'applicable' },
]

export const STEP_STATES = [
  { title: 'Klaar', value: 'done' },
  { title: 'Bezig', value: 'busy' },
  { title: 'Nog niet begonnen', value: 'open' },
]

export const titleOf = (list, value) => (list.find((item) => item.value === value) || {}).title
