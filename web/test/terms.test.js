import test from "node:test";
import assert from "node:assert/strict";
import { markTerms, markTermsInBlocks } from "../src/lib/terms.js";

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

test("a word that is joined to a term with a hyphen is marked as a whole", () => {
  assert.deepEqual(parts(markTerms("Het trialoog-overleg begint.", [TRIALOOG])), [
    ["Het ", 0],
    ["trialoog-overleg", 1],
    [" begint.", 0],
  ]);
  assert.deepEqual(parts(markTerms("De trialoog- en raadsfase.", [TRIALOOG])), [
    ["De ", 0],
    ["trialoog", 1],
    ["- en raadsfase.", 0],
  ]);
});

/* A paragraph of an article. Each piece is a text, or a text with its marks. */
const paragraph = (key, pieces, { style = "normal", markDefs = [] } = {}) => ({
  _type: "block",
  _key: key,
  style,
  markDefs,
  children: pieces.map((piece, index) => {
    const [text, marks = []] = [piece].flat();
    return { _type: "span", _key: `${key}s${index}`, text, marks };
  }),
});
const marked = (block) =>
  block.children
    .filter(({ marks }) => marks.some((mark) => /^term\d+$/.test(mark)))
    .map(({ text }) => text);

test("an article explains a term once, at its first place", () => {
  const blocks = [
    paragraph("a", ["Hier staat niets."]),
    paragraph("b", ["De Raad wil een trialoog."]),
    paragraph("c", ["De Raad wil nog een trialoog."]),
  ];
  const result = markTermsInBlocks(blocks, [RAAD, TRIALOOG]);
  assert.equal(result[0], blocks[0]);
  assert.deepEqual(marked(result[1]), ["Raad", "trialoog"]);
  assert.equal(result[2], blocks[2]);
  assert.deepEqual(
    result[1].children.map(({ text }) => text),
    ["De ", "Raad", " wil een ", "trialoog", "."],
  );
  const [raad, trialoog] = result[1].markDefs;
  assert.equal(raad._type, "note");
  assert.equal(raad.content[0].children[0].text, "De ministers.");
  assert.equal(trialoog.content[0].children[0].text, "Het overleg.");
  assert.equal(new Set(result[1].children.map(({ _key }) => _key)).size, 5);
  assert.equal(blocks[1].children.length, 1);
});

test("an article keeps its text when there are no terms", () => {
  const blocks = [paragraph("a", ["De Raad wil dit."])];
  assert.equal(markTermsInBlocks(blocks, []), blocks);
  assert.equal(markTermsInBlocks(null, [RAAD]), null);
});

test("a term in a heading, a quote, a link or code is left alone", () => {
  const link = { _key: "l1", _type: "link", href: "https://example.org" };
  const blocks = [
    paragraph("a", ["De Raad beslist"], { style: "h2" }),
    paragraph("b", ["De Raad zegt dit."], { style: "blockquote" }),
    paragraph("c", [["De Raad", ["l1"]], " en ", ["de Raad", ["code"]], "."], { markDefs: [link] }),
    { _type: "mainImage", _key: "d", alt: "De Raad" },
    paragraph("e", ["Nu de Raad."]),
  ];
  const result = markTermsInBlocks(blocks, [RAAD]);
  assert.deepEqual(result.slice(0, 4), blocks.slice(0, 4));
  assert.deepEqual(marked(result[4]), ["Raad"]);
});

test("a term keeps the layout of its words, and the notes of the writer stay", () => {
  const note = { _key: "n1", _type: "note", content: [] };
  const blocks = [
    paragraph("a", [["Zie de Raad hier", ["strong"]], " en ", ["dit", ["n1"]], "."], {
      markDefs: [note],
    }),
  ];
  const [block] = markTermsInBlocks(blocks, [RAAD]);
  assert.deepEqual(
    block.children.map(({ text, marks }) => [text, marks]),
    [
      ["Zie de ", ["strong"]],
      ["Raad", ["strong", "term0"]],
      [" hier", ["strong"]],
      [" en ", []],
      ["dit", ["n1"]],
      [".", []],
    ],
  );
  assert.deepEqual(
    block.markDefs.map(({ _key }) => _key),
    ["n1", "term0"],
  );
});

test("words with a note of the writer count as the explanation of the term", () => {
  const note = { _key: "n1", _type: "note", content: [] };
  const blocks = [
    paragraph("a", ["Na de ", ["trialoog", ["n1"]], " stemt de Raad."], { markDefs: [note] }),
    paragraph("b", ["De trialoog en de Raad."]),
  ];
  const result = markTermsInBlocks(blocks, [RAAD, TRIALOOG]);
  assert.deepEqual(marked(result[0]), ["Raad"]);
  assert.equal(result[1], blocks[1]);
});

test("a list item is read like a paragraph", () => {
  const item = { ...paragraph("a", ["De Raad beslist."]), listItem: "bullet", level: 1 };
  const [result] = markTermsInBlocks([item], [RAAD]);
  assert.deepEqual(marked(result), ["Raad"]);
  assert.equal(result.listItem, "bullet");
});
