import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'
import { checkKeyPoints, checkPositions, checkTimeline } from '../schemas/dossierRules.js'

const require = createRequire(import.meta.url)
const { splitCertainty, splitLabel, toDocument } = require('../scripts/import-dossiers.js')
const { AS_OF, DOSSIERS } = require('../../web/src/data/dossiers')

// Stand-ins for what the script reads from the CMS: every article and category exists.
const lookups = {
  postIdBySlug: new Proxy({}, { get: (_, slug) => `post-${slug}` }),
  categoryIdByTitle: new Proxy({}, { get: (_, title) => `category-${title}` }),
}
const documents = DOSSIERS.map((dossier, index) => toDocument(dossier, index, lookups))
const byId = (id) => documents.find(({ _id }) => _id === `drafts.dossier-${id}`)

test('a date label becomes a precision, or stays as own wording', () => {
  assert.deepEqual(splitLabel('2025-11-19', '19 november 2025'), { precision: 'day' })
  assert.deepEqual(splitLabel('2027-02-28', 'Februari 2027'), { precision: 'month' })
  assert.deepEqual(splitLabel('2027-06-30', 'Tweede kwartaal 2027'), { precision: 'quarter' })
  assert.deepEqual(splitLabel('2027-05-31', 'Voorjaar 2027'), {
    precision: 'day',
    label: 'Voorjaar 2027',
  })
})

test('a sentence about certainty moves out of the text', () => {
  assert.deepEqual(splitCertainty('Stemming in de commissies. Gemeld, niet bevestigd.'), {
    text: 'Stemming in de commissies.',
    certainty: 'reported',
  })
  assert.deepEqual(splitCertainty('Stemming. De datum is voorlopig.'), {
    text: 'Stemming.',
    certainty: 'provisional',
  })
  assert.deepEqual(splitCertainty('De wet treedt in werking.'), {
    text: 'De wet treedt in werking.',
    certainty: 'confirmed',
  })
})

test('all four dossiers come over as drafts, in the order of the homepage', () => {
  assert.deepEqual(
    documents.map(({ _id, order }) => [_id, order]),
    [
      ['drafts.dossier-ai-omnibus', 10],
      ['drafts.dossier-digitale-omnibus', 20],
      ['drafts.dossier-cloud-and-ai-development-act', 30],
      ['drafts.dossier-chips-act', 40],
    ],
  )
  for (const document of documents) {
    assert.equal(document.updatedOn, AS_OF)
    assert.equal(document.slug.current, document._id.replace('drafts.dossier-', ''))
  }
})

test('every dossier has exactly one next step and passes the rules of the Studio', () => {
  for (const document of documents) {
    assert.equal(document.timeline.filter(({ isNext }) => isNext).length, 1, document._id)
    assert.equal(checkTimeline(document.timeline), true)
    for (const topic of document.changes || []) assert.equal(checkPositions(topic.positions), true)
    if (document.keyPoints) assert.equal(checkKeyPoints(document.keyPoints), true)
  }
})

test('the AI-omnibus is a law with "Wanneer geldt wat" instead of the six steps', () => {
  const document = byId('ai-omnibus')
  assert.equal(document.kind, 'law')
  assert.equal(document.status, 'law')
  assert.equal(document.routeSteps, undefined)
  assert.deepEqual(
    document.timeline.filter(({ isMilestone }) => isMilestone).map(({ date }) => date),
    ['2026-07-27', '2026-12-02', '2027-12-02', '2028-08-02'],
  )
  assert.equal(document.timeline.find(({ isNext }) => isNext).date, '2027-12-02')
  assert.deepEqual(
    document.changes[0].positions.map(({ label }) => label),
    ['before', 'upcoming'],
  )
  assert.deepEqual(
    document.changes[1].positions.map(({ label }) => label),
    ['before', 'current'],
  )
})

test('the digitale omnibus is a proposal with the six steps and the position of the Raad', () => {
  const document = byId('digitale-omnibus')
  assert.equal(document.kind, 'proposal')
  assert.deepEqual(Object.values(document.routeSteps).slice(1), [
    'done',
    'done',
    'busy',
    'open',
    'open',
    'open',
  ])
  assert.ok(document.timeline.every(({ isMilestone }) => !isMilestone))
  assert.deepEqual(
    document.changes[0].positions.map(({ label }) => label),
    ['current', 'council'],
  )
  const next = document.timeline.find(({ isNext }) => isNext)
  assert.deepEqual(
    [next.date, next.precision, next.certainty, next.text],
    ['2027-02-28', 'month', 'reported', 'Stemming in de commissies van het Parlement.'],
  )
  assert.deepEqual(
    document.topics.map(({ _ref }) => _ref),
    ['category-privacyrecht', 'category-cookies & advertenties'],
  )
})

test('a dossier without a page comes over with its card and its next step', () => {
  const document = byId('cloud-and-ai-development-act')
  assert.equal(document.seoTitle, undefined)
  assert.equal(document.changes, undefined)
  assert.deepEqual(
    document.timeline.map(({ date, label, certainty, text }) => [date, label, certainty, text]),
    [
      [
        '2027-03-15',
        '15 en 16 maart 2027',
        'provisional',
        'Stemming in de commissies van het Europees Parlement.',
      ],
    ],
  )
  assert.deepEqual(byId('chips-act').topics, [])
})

test('no text of the two pages gets lost', () => {
  for (const { id, page } of DOSSIERS.filter(({ page }) => page)) {
    const document = byId(id)
    assert.equal(document.changes.length, page.changes.items.length)
    assert.equal(document.timeline.length, page.timeline.length)
    assert.equal(document.articles.length, page.articles.length)
    assert.deepEqual(
      document.sources.map(({ title, href }) => ({ title, href })),
      page.sources,
    )
    assert.deepEqual(document.keyPoints, page.keyPoints)
    page.changes.items.forEach(({ before, after, href }, index) => {
      const topic = document.changes[index]
      assert.deepEqual([topic.positions[0].text, topic.positions[1].text], [before, after])
      assert.equal(topic.href, href)
    })
  }
})
