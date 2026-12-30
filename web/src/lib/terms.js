/**
 * Finds the terms from the CMS in a text of a dossier, so that the page can show their explanation
 * with the card that the notes in articles use.
 *
 * A term matches as a whole word, written the way the Studio has it. Only its first letter may be a
 * capital in the text when the term has none, for the start of a sentence. So "Raad" does not match
 * "raad", and "trialoog" matches "Trialoog".
 *
 * This file is CommonJS because the tests read it as well.
 */
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const toPattern = (variant) => {
  const first = variant[0];
  const start =
    first !== first.toUpperCase()
      ? `[${escape(first)}${escape(first.toUpperCase())}]`
      : escape(first);
  return new RegExp(
    `(?<![\\p{L}\\p{N}])${start}${escape(variant.slice(1))}(?![\\p{L}\\p{N}])`,
    "u",
  );
};

const getVariants = ({ title, variants }) =>
  [title, ...(variants || [])]
    .map((variant) => (variant || "").trim())
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);

/* The first place in the text where one of the ways to write the term stands. */
const find = (text, term) =>
  getVariants(term)
    .map((variant) => toPattern(variant).exec(text))
    .filter(Boolean)
    .map(({ index, 0: words }) => ({ term, start: index, end: index + words.length }))
    .sort((a, b) => a.start - b.start || b.end - a.end)[0];

const getKey = (term) => term._id || term.id || term.title;

/**
 * Returns the text as a block of Portable Text in which each term is a note, or null if the text
 * holds no term that is still to explain.
 *
 * `used` is the set of terms that an earlier text of the same part of the page explained already.
 * This function adds the terms that it marks.
 */
const markTerms = (text, terms, used = new Set()) => {
  if (!text) return null;
  const places = [];
  (terms || [])
    .filter((term) => term && term.explanation && !used.has(getKey(term)))
    .map((term) => find(text, term))
    .filter(Boolean)
    .sort((a, b) => a.start - b.start || b.end - a.end)
    .forEach((place) => {
      const last = places[places.length - 1];
      if (!last || place.start >= last.end) places.push(place);
    });
  if (places.length === 0) return null;

  const children = [];
  const markDefs = [];
  const add = (words, marks = []) => {
    if (words) children.push({ _type: "span", _key: `s${children.length}`, text: words, marks });
  };
  let position = 0;
  places.forEach(({ term, start, end }, index) => {
    const key = `term${index}`;
    used.add(getKey(term));
    add(text.slice(position, start));
    add(text.slice(start, end), [key]);
    markDefs.push({
      _key: key,
      _type: "note",
      content: [
        {
          _type: "block",
          _key: `${key}text`,
          style: "normal-note",
          markDefs: [],
          children: [{ _type: "span", _key: "s0", text: term.explanation, marks: [] }],
        },
      ],
    });
    position = end;
  });
  add(text.slice(position));

  return { _type: "block", _key: "text", style: "normal", markDefs, children };
};

module.exports = { markTerms };
