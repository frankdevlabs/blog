import assert from 'node:assert/strict'
import test from 'node:test'
import { checkKeyPoints, checkPositions, checkTimeline } from '../schemas/dossierRules.js'

const position = (label) => ({ label, text: 'Tekst' })

test('a topic needs at least two texts', () => {
  assert.equal(typeof checkPositions(undefined), 'string')
  assert.equal(typeof checkPositions([position('current')]), 'string')
  assert.equal(checkPositions([position('current'), position('council')]), true)
})

test('every text of a topic needs a label', () => {
  assert.match(checkPositions([position('current'), { text: 'Tekst' }]), /label nodig/)
})

test('a label can be used once per topic', () => {
  const twice = [position('current'), position('council'), position('council')]
  assert.match(checkPositions(twice), /Dit wil de Raad, nog geen wet/)
  assert.equal(
    checkPositions([position('current'), position('commission'), position('council')]),
    true,
  )
})

test('at most one moment is the next step', () => {
  assert.equal(checkTimeline(undefined), true)
  assert.equal(checkTimeline([{ isNext: false }, {}]), true)
  assert.equal(checkTimeline([{ isNext: true }, { isNext: false }]), true)
  assert.match(checkTimeline([{ isNext: true }, { isNext: true }]), /2 momenten/)
})

test('"In het kort" takes two to four points', () => {
  assert.equal(typeof checkKeyPoints(undefined), 'string')
  assert.equal(typeof checkKeyPoints(['Eén']), 'string')
  assert.equal(typeof checkKeyPoints(['Eén', ' ']), 'string')
  assert.equal(checkKeyPoints(['Eén', 'Twee']), true)
  assert.equal(checkKeyPoints(['1', '2', '3', '4']), true)
  assert.equal(typeof checkKeyPoints(['1', '2', '3', '4', '5']), 'string')
})
