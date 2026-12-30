// The rules that the Studio checks before a dossier can be published. They are plain functions,
// without Sanity, so they can be tested. Each returns `true` or the message for the editor.
import { POSITION_LABELS, titleOf } from './dossierOptions.js'

// A topic under "Wat verandert er" compares at least two texts, and every text says what it is:
// the old rule, the law of today or a position. A label can be used once per topic.
export function checkPositions(positions) {
  const list = positions || []
  if (list.length < 2)
    return 'Geef minstens twee teksten, bijvoorbeeld de huidige regel en het voorstel.'
  if (list.some((position) => !position || !position.label))
    return 'Elke tekst heeft een label nodig.'

  const seen = new Set()
  for (const { label } of list) {
    if (seen.has(label)) {
      return `Het label "${titleOf(POSITION_LABELS, label) || label}" staat er twee keer. Een label mag per onderwerp één keer voorkomen.`
    }
    seen.add(label)
  }
  return true
}

// The card shows one next step, so at most one moment can carry the mark.
export function checkTimeline(timeline) {
  const marked = (timeline || []).filter((moment) => moment && moment.isNext).length
  return marked > 1
    ? `${marked} momenten hebben het vinkje "Volgende stap". Hooguit één moment mag het hebben.`
    : true
}

export function checkKeyPoints(keyPoints) {
  const count = (keyPoints || []).filter((point) => (point || '').trim()).length
  return count >= 2 && count <= 4 ? true : 'Geef twee tot vier punten.'
}
