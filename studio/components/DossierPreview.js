// The tab "Voorvertoning" of a dossier: the page as the website will show it, drafts included.
//
// The tab loads the page /voorvertoning/ of the website in a frame and sends the dossier to it,
// together with the documents it refers to and the terms. That page draws the dossier with the
// same components as the real page. The draft goes from this tab to the frame inside the browser
// and nowhere else, so no key is needed and nothing is built.
//
// The website only listens to the addresses of the Studio that it knows: see studioOrigins in
// web/src/lib/config.ts. If the Studio moves to another address, add it there.
import { createElement as h, useEffect, useMemo, useRef, useState } from 'react'
import { useClient } from 'sanity'

const SITE = (process.env.SANITY_STUDIO_PREVIEW_URL || 'https://franksblog.nl').replace(/\/$/, '')
const SITE_ORIGIN = new URL(SITE).origin
const API_VERSION = '2025-02-19'
// The same count as the website: see getReadingTime in web/src/lib/sanity.ts
const WORDS_PER_MINUTE = 200

// With drafts laid over the published documents, so a related dossier or a term that is being
// edited shows its newest text. The ids are those of the published documents.
const QUERY = `{
  "linked": *[_id in $ids]{
    _id, _type, title, slug, status, summary, publishedAt, externalUrl,
    "words": count(string::split(pt::text(body), " "))
  },
  "terms": *[_type == "term"]{ _id, title, variants, explanation }
}`

const getIds = (document) =>
  ['topics', 'articles', 'related']
    .flatMap((field) => document[field] || [])
    .map((reference) => reference && reference._ref)
    .filter(Boolean)
    .sort()

export default function DossierPreview({ document }) {
  const displayed = document.displayed
  const client = useClient({ apiVersion: API_VERSION })
  const frame = useRef(null)
  const [isReady, setIsReady] = useState(false)
  const [extra, setExtra] = useState(null)
  const ids = useMemo(() => getIds(displayed).join(','), [displayed])

  // The page in the frame says when it can take a dossier
  useEffect(() => {
    const onMessage = ({ origin, data }) => {
      if (origin === SITE_ORIGIN && data && data.type === 'dossier-preview-ready') setIsReady(true)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  useEffect(() => {
    let isCurrent = true
    client
      .withConfig({ perspective: 'drafts' })
      .fetch(QUERY, { ids: ids ? ids.split(',') : [] })
      .then(({ linked, terms }) => {
        if (!isCurrent) return
        setExtra({
          terms,
          linked: linked.map(({ words, ...other }) => ({
            ...other,
            readingTimeInMinutes: Math.ceil((words || 0) / WORDS_PER_MINUTE),
          })),
        })
      })
      .catch(() => isCurrent && setExtra({ terms: [], linked: [] }))
    return () => {
      isCurrent = false
    }
  }, [client, ids])

  // Send the dossier again after each change, a moment after the last keystroke
  useEffect(() => {
    if (!isReady || !extra || !frame.current) return undefined
    const timer = setTimeout(() => {
      frame.current.contentWindow.postMessage(
        { type: 'dossier-preview', document: displayed, ...extra },
        SITE_ORIGIN,
      )
    }, 150)
    return () => clearTimeout(timer)
  }, [isReady, extra, displayed])

  return h(
    'div',
    { style: { display: 'flex', flexDirection: 'column', height: '100%' } },
    h(
      'p',
      { style: { margin: 0, padding: '8px 16px', fontSize: 13, opacity: 0.75 } },
      isReady
        ? 'Zo komt de pagina op de website te staan. Je ziet je wijzigingen direct, ook als ze nog niet gepubliceerd zijn.'
        : `De voorvertoning wordt geladen vanaf ${SITE_ORIGIN}. Blijft dit staan, dan laat de website dit adres van de Studio niet toe.`,
    ),
    h('iframe', {
      ref: frame,
      src: `${SITE}/voorvertoning/`,
      title: 'Voorvertoning van het dossier',
      style: { flex: 1, width: '100%', border: 0, background: '#fff' },
    }),
  )
}
