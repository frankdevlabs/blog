// One-off: copies the dossiers from web/src/data/dossiers/ into the CMS, as drafts.
//
//   node scripts/import-dossiers.js            shows what would be created, writes nothing
//   node scripts/import-dossiers.js --json     the same, and prints the documents
//   node scripts/import-dossiers.js --write    creates the drafts
//
// Needs SANITY_STUDIO_PROJECT_ID and SANITY_STUDIO_DATASET, and for --write a token with write
// access in SANITY_AUTH_TOKEN. A dossier that already exists in the CMS, published or as a draft,
// is skipped: the script never changes an existing document, and it never publishes.
//
// The two dossiers with a page come over whole. The other two come over with their card and their
// next step. This script goes away together with the data files once the website reads the CMS.
const { AS_OF, DOSSIERS } = require('../../web/src/data/dossiers')

const API_VERSION = 'v2025-02-19'

const STATUSES = { 'Wet, van kracht': 'law', 'Voorstel, nog geen wet': 'proposal' }

const POSITION_LABELS = {
  'Zo was het': 'before',
  'Dit geldt nu': 'current',
  'Dit geldt later': 'upcoming',
  'Dit wil de Raad, nog geen wet': 'council',
}

// The titles of the categories in the CMS that stand for the topics of web/src/lib/topics.js.
const TOPIC_TITLES = {
  ai: 'AI',
  privacyrecht: 'Privacyrecht',
  'cookies-advertenties': 'Cookies & advertenties',
  'server-side-tagging': 'Server-side tagging',
}

const ROUTE_STEPS = ['proposal', 'council', 'parliament', 'negotiation', 'adopted', 'applicable']

// What the data files do not say in a form that a script can read.
// - `certainty`: moments whose sentence says "naar verwachting" or "wil", by date.
// - `nextDate`: the date behind the next step of a dossier without a timeline.
const EXTRA = {
  'ai-omnibus': {
    officialId: 'Verordening (EU) 2026/1744',
    certainty: { '2027-06-30': 'provisional' },
  },
  'digitale-omnibus': {
    officialId: '2025/0360 (COD)',
    certainty: { '2027-05-31': 'provisional' },
  },
  'cloud-and-ai-development-act': { officialId: '2026/0138 (COD)', nextDate: '2027-03-15' },
  'chips-act': { officialId: '2026/0139 (COD)', nextDate: '2027-01-25' },
}

// A sentence at the end of a text that only says how sure the date is. It moves to the field
// "certainty", so the website can show it the same way everywhere.
const CERTAINTY_SENTENCES = [
  [/\s*(De datum is )?gemeld, niet bevestigd\.$/i, 'reported'],
  [/\s*De datum is voorlopig\.$/i, 'provisional'],
]

// A moment of a law on which a part of it starts to apply: these make up "Wanneer geldt wat".
const APPLIES = /treedt in werking|gaat gelden|gaan gelden/

const sameText = (a, b) => (a || '').trim().toLowerCase() === (b || '').trim().toLowerCase()

const formatDate = (date, options) =>
  new Date(date).toLocaleDateString('nl-NL', { timeZone: 'UTC', ...options })

const writtenAs = {
  day: (date) => formatDate(date, { day: 'numeric', month: 'long', year: 'numeric' }),
  month: (date) => formatDate(date, { month: 'long', year: 'numeric' }),
  quarter: (date) => {
    const quarter = Math.floor(new Date(date).getUTCMonth() / 3)
    return `${['Eerste', 'Tweede', 'Derde', 'Vierde'][quarter]} kwartaal ${date.slice(0, 4)}`
  },
}

// Finds the precision that writes the date the way the label does. A label that no precision
// gives, such as "Voorjaar 2027", stays as the own wording of the date.
function splitLabel(date, label) {
  const precision = Object.keys(writtenAs).find((name) => sameText(writtenAs[name](date), label))
  return precision ? { precision } : { precision: 'day', label }
}

function splitCertainty(text) {
  for (const [sentence, certainty] of CERTAINTY_SENTENCES) {
    if (sentence.test(text)) return { text: text.replace(sentence, ''), certainty }
  }
  return { text, certainty: 'confirmed' }
}

const withKeys = (items) => items.map((item, index) => ({ _key: `k${index}`, ...item }))

const references = (ids) => withKeys(ids.map((_ref) => ({ _type: 'reference', _ref })))

function toMoment({ date, label, text }, { isLaw, isNext, certainty }) {
  const split = splitCertainty(text)
  return {
    _type: 'dossierMoment',
    date,
    ...splitLabel(date, label),
    certainty: certainty || split.certainty,
    text: split.text,
    isNext,
    isMilestone: isLaw && APPLIES.test(text),
  }
}

function toTimeline({ id, next, page }, isLaw) {
  const extra = EXTRA[id]
  if (!page) {
    const moment = { date: extra.nextDate, label: next.date, text: next.text }
    return [toMoment(moment, { isLaw, isNext: true })]
  }

  const timeline = page.timeline.map((moment) =>
    toMoment(moment, {
      isLaw,
      isNext: sameText(moment.label, next.date),
      certainty: (extra.certainty || {})[moment.date],
    }),
  )
  if (timeline.filter((moment) => moment.isNext).length !== 1) {
    throw new Error(`${id}: the next step "${next.date}" is not exactly one moment in the timeline`)
  }
  return timeline
}

function toTopic({ title, href, before, after, afterLabel }, labels) {
  const position = (text, label) => {
    if (!POSITION_LABELS[label]) throw new Error(`Unknown label "${label}" at "${title}"`)
    return { _type: 'dossierPosition', label: POSITION_LABELS[label], text }
  }
  return {
    _type: 'dossierTopic',
    title,
    href,
    positions: withKeys([
      position(before, labels.before.label),
      position(after, afterLabel || labels.after.label),
    ]),
  }
}

function toPage({ id, page }, isLaw, { postIdBySlug }) {
  const { stage, changes } = page
  const articles = page.articles.map((slug) => {
    if (!postIdBySlug[slug]) throw new Error(`${id}: no published article with slug "${slug}"`)
    return postIdBySlug[slug]
  })
  return {
    seoTitle: page.title,
    seoDescription: page.description,
    lead: page.lead,
    routeHeading: stage.heading,
    routeExplanation: stage.explanation,
    // A law shows "Wanneer geldt wat" instead of the six steps.
    ...(isLaw
      ? {}
      : {
          routeSteps: {
            _type: 'dossierRouteSteps',
            ...Object.fromEntries(ROUTE_STEPS.map((step, index) => [step, stage.steps[index]])),
          },
        }),
    keyPoints: page.keyPoints,
    audiences: withKeys(page.audiences.map((item) => ({ _type: 'dossierAudience', ...item }))),
    changesHeading: changes.heading,
    changesIntro: changes.intro,
    changes: withKeys(changes.items.map((item) => toTopic(item, changes))),
    articles: references(articles),
    sources: withKeys(page.sources.map((item) => ({ _type: 'dossierSource', ...item }))),
  }
}

// Turns one entry of DOSSIERS into the draft of a dossier document.
function toDocument(dossier, index, lookups) {
  const { id, title, repository, status, summary, topics, page } = dossier
  if (!STATUSES[status]) throw new Error(`${id}: unknown status "${status}"`)
  const isLaw = STATUSES[status] === 'law'

  const categories = topics.map((topic) => {
    const categoryId = lookups.categoryIdByTitle[TOPIC_TITLES[topic].toLowerCase()]
    if (!categoryId) throw new Error(`${id}: no category "${TOPIC_TITLES[topic]}" in the CMS`)
    return categoryId
  })

  return {
    _id: `drafts.dossier-${id}`,
    _type: 'dossier',
    title,
    slug: { _type: 'slug', current: id },
    kind: isLaw ? 'law' : 'proposal',
    officialId: EXTRA[id].officialId,
    topics: references(categories),
    showOnHomepage: true,
    order: (index + 1) * 10,
    status: STATUSES[status],
    summary,
    ...(page ? toPage(dossier, isLaw, lookups) : {}),
    timeline: withKeys(toTimeline(dossier, isLaw)),
    updatedOn: AS_OF,
    tracker: { _type: 'dossierTracker', url: repository },
  }
}

async function request(path, options = {}) {
  const { SANITY_STUDIO_PROJECT_ID: projectId, SANITY_AUTH_TOKEN: token } = process.env
  const response = await fetch(`https://${projectId}.api.sanity.io/${API_VERSION}${path}`, {
    ...options,
    headers: {
      'content-type': 'application/json',
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  })
  const body = await response.json()
  if (!response.ok) throw new Error(`${response.status} on ${path}: ${JSON.stringify(body)}`)
  return body
}

async function query(groq, perspective) {
  const dataset = process.env.SANITY_STUDIO_DATASET
  const search = new URLSearchParams({ query: groq, perspective })
  return (await request(`/data/query/${dataset}?${search}`)).result
}

async function main() {
  const write = process.argv.includes('--write')
  for (const name of ['SANITY_STUDIO_PROJECT_ID', 'SANITY_STUDIO_DATASET']) {
    if (!process.env[name]) throw new Error(`Set ${name} first`)
  }

  const [posts, categories] = await Promise.all([
    query('*[_type == "post" && defined(slug.current)]{_id, "slug": slug.current}', 'published'),
    query('*[_type == "category"]{_id, title}', 'published'),
  ])
  const lookups = {
    postIdBySlug: Object.fromEntries(posts.map(({ _id, slug }) => [slug, _id])),
    categoryIdByTitle: Object.fromEntries(
      categories.map(({ _id, title }) => [(title || '').trim().toLowerCase(), _id]),
    ),
  }

  // The topics of the website are matched to categories by their title. A topic that never had a
  // category of its own has to get one before a dossier can point to it.
  const needed = [...new Set(DOSSIERS.flatMap(({ topics }) => topics))].map(
    (id) => TOPIC_TITLES[id],
  )
  const missing = needed.filter((title) => !lookups.categoryIdByTitle[title.toLowerCase()])
  if (missing.length > 0) {
    throw new Error(
      `Create and publish these categories in the Studio first: ${missing.join(', ')}`,
    )
  }

  const documents = DOSSIERS.map((dossier, index) => toDocument(dossier, index, lookups))

  // Both the draft and the published document count as "already there".
  const ids = documents.flatMap(({ _id }) => [_id, _id.replace(/^drafts\./, '')])
  const existing = await query(`*[_id in ${JSON.stringify(ids)}]._id`, 'raw')
  const isNew = ({ _id }) =>
    !existing.includes(_id) && !existing.includes(_id.replace(/^drafts\./, ''))

  for (const document of documents) {
    const parts = [
      `${document.timeline.length} moments`,
      `${(document.changes || []).length} topics`,
      `${(document.articles || []).length} articles`,
    ]
    console.log(`${isNew(document) ? 'new ' : 'skip'}  ${document._id}  (${parts.join(', ')})`)
  }
  if (process.argv.includes('--json')) console.log(JSON.stringify(documents, null, 2))

  const mutations = documents.filter(isNew).map((document) => ({ create: document }))
  if (!write) return console.log('\nNothing written. Run again with --write to create the drafts.')
  if (mutations.length === 0) return console.log('\nNothing to create.')

  const dataset = process.env.SANITY_STUDIO_DATASET
  const body = JSON.stringify({ mutations })
  const result = await request(`/data/mutate/${dataset}`, { method: 'POST', body })
  console.log(`\nCreated ${result.results.length} drafts. Review and publish them in the Studio.`)
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message)
    process.exit(1)
  })
}

module.exports = { splitCertainty, splitLabel, toDocument }
