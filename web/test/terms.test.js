const test = require("node:test");
const assert = require("node:assert/strict");
const { markTerms } = require("../src/lib/terms");

const RAAD = {
  _id: "term-raad",
  title: "Raad",
  variants: ["Raad van de EU"],
  explanation: "De ministers.",
};
const TRIALOOG = {
  _id: "term-trialoog",
  title: "trialoog",
  variants: ["trialogen"],
  explanation: "Het overleg.",
};

const parts = (block) => block.children.map(({ text, marks }) => [text, marks.length]);

test("a text without terms stays a plain text", () => {
  assert.equal(markTerms("Hier staat niets bijzonders.", [RAAD, TRIALOOG]), null);
  assert.equal(markTerms("", [RAAD]), null);
  assert.equal(markTerms("De Raad wil dit.", []), null);
});

test("a term becomes a note with its explanation", () => {
  const block = markTerms("De Raad wil dit.", [RAAD]);
  assert.deepEqual(parts(block), [
    ["De ", 0],
    ["Raad", 1],
    [" wil dit.", 0],
  ]);
  assert.equal(block.markDefs.length, 1);
  assert.equal(block.markDefs[0]._type, "note");
  assert.equal(block.markDefs[0].content[0].children[0].text, "De ministers.");
  assert.deepEqual(block.children[1].marks, [block.markDefs[0]._key]);
});

test("only whole words count, and only the first place", () => {
  assert.equal(markTerms("De gemeenteRaad en de Raadsleden.", [RAAD]), null);
  assert.deepEqual(parts(markTerms("De Raad, en nog eens de Raad.", [RAAD])), [
    ["De ", 0],
    ["Raad", 1],
    [", en nog eens de Raad.", 0],
  ]);
});

test("capitals count, except the first letter of a term without one", () => {
  assert.equal(markTerms("Ik raad dit af.", [RAAD]), null);
  assert.deepEqual(parts(markTerms("Trialoog volgt.", [TRIALOOG])), [
    ["Trialoog", 1],
    [" volgt.", 0],
  ]);
});

test("the longest way to write a term wins", () => {
  assert.deepEqual(parts(markTerms("De Raad van de EU beslist.", [RAAD])), [
    ["De ", 0],
    ["Raad van de EU", 1],
    [" beslist.", 0],
  ]);
  assert.deepEqual(parts(markTerms("Na de trialogen.", [TRIALOOG])), [
    ["Na de ", 0],
    ["trialogen", 1],
    [".", 0],
  ]);
});

test("a term that an earlier text explained is skipped", () => {
  const used = new Set();
  assert.ok(markTerms("De Raad wil dit.", [RAAD, TRIALOOG], used));
  assert.equal(markTerms("De Raad wil dat.", [RAAD, TRIALOOG], used), null);
  assert.deepEqual(parts(markTerms("De Raad wil een trialoog.", [RAAD, TRIALOOG], used)), [
    ["De Raad wil een ", 0],
    ["trialoog", 1],
    [".", 0],
  ]);
});

test("two terms in one text each get their own note", () => {
  const block = markTerms("Na de trialoog stemt de Raad.", [RAAD, TRIALOOG]);
  assert.deepEqual(parts(block), [
    ["Na de ", 0],
    ["trialoog", 1],
    [" stemt de ", 0],
    ["Raad", 1],
    [".", 0],
  ]);
  assert.equal(new Set(block.markDefs.map(({ _key }) => _key)).size, 2);
});

test("a term without an explanation is not marked", () => {
  assert.equal(markTerms("De Raad wil dit.", [{ title: "Raad" }]), null);
});
