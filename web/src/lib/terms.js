/**
 * Finds the terms from the CMS in a text of a dossier or of an article, so that the page can show
 * their explanation with the card that the notes in articles use.
 *
 * A term matches as a whole word, written the way the Studio has it. Only its first letter may be a
 * capital in the text when the term has none, for the start of a sentence. So "Raad" does not match
 * "raad", and "trialoog" matches "Trialoog". In a word such as "trialoog-overleg" the whole word is
 * marked, so that the button of the card does not stand in the middle of it.
 */
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const toPattern = (variant) => {
  const first = variant[0];
  const start =
    first !== first.toUpperCase()
      ? `[${escape(first)}${escape(first.toUpperCase())}]`
      : escape(first);
  // A word that is joined to the term with a hyphen belongs to it: "doorgifte-mechanisme"
  return new RegExp(
    `(?<![\\p{L}\\p{N}])${start}${escape(variant.slice(1))}(?:-[\\p{L}\\p{N}]+)*(?![\\p{L}\\p{N}])`,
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

/* The places in the text where a term stands that is still to explain: for each term its first
   place, and no two places over the same words. */
const findPlaces = (text, terms, used) => {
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
  return places;
};

/* The explanation of a term as a note, which the page shows in a card at the words. */
const toNote = (key, term) => ({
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

/**
 * Returns the text as a block of Portable Text in which each term is a note, or null if the text
 * holds no term that is still to explain.
 *
 * `used` is the set of terms that an earlier text of the same part of the page explained already.
 * This function adds the terms that it marks.
 */
const markTerms = (text, terms, used = new Set()) => {
  if (!text) return null;
  const places = findPlaces(text, terms, used);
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
    markDefs.push(toNote(key, term));
    position = end;
  });
  add(text.slice(position));

  return { _type: "block", _key: "text", style: "normal", markDefs, children };
};

/* The layout in which a term is explained. Any other mark is code, a link or a note. */
const PLAIN_MARKS = ["strong", "em", "underline", "strike-through"];

/**
 * Marks the terms in the text of an article. Each term is explained once, at its first place in a
 * paragraph or a list. Returns new blocks; a block without a term is returned as it is.
 *
 * A term is left alone:
 * - in a heading and in a quote;
 * - in a link and in code, because a click there does something else already;
 * - in words that have a note of the writer. The writer explains those words there, so the term
 *   counts as explained for the rest of the article.
 *
 * A term is found only inside one piece of text with the same layout: "gerechtvaardigd belang" with
 * only its second word in bold is not found.
 */
const markTermsInBlocks = (blocks, terms) => {
  if (!blocks || !terms || terms.length === 0) return blocks;
  const used = new Set();
  return blocks.map((block) => {
    const isText = block && block._type === "block" && Array.isArray(block.children);
    if (!isText || (block.style && block.style !== "normal")) return block;
    const markDefs = block.markDefs || [];

    // The words of each note of the writer explain the terms that stand in them
    markDefs
      .filter(({ _type }) => _type === "note")
      .forEach(({ _key }) => {
        const words = block.children
          .filter(({ marks }) => (marks || []).includes(_key))
          .map(({ text }) => text || "")
          .join("");
        findPlaces(words, terms, used).forEach(({ term }) => used.add(getKey(term)));
      });

    const children = [];
    const notes = [];
    block.children.forEach((span) => {
      const marks = span.marks || [];
      const isPlain =
        span._type === "span" &&
        typeof span.text === "string" &&
        marks.every((mark) => PLAIN_MARKS.includes(mark));
      const places = isPlain ? findPlaces(span.text, terms, used) : [];
      if (places.length === 0) return children.push(span);
      let position = 0;
      const add = (text, extra = []) => {
        if (!text) return;
        const _key = `${span._key || "span"}-${children.length}`;
        children.push({ ...span, _key, text, marks: [...marks, ...extra] });
      };
      places.forEach(({ term, start, end }) => {
        const key = `term${notes.length}`;
        used.add(getKey(term));
        add(span.text.slice(position, start));
        add(span.text.slice(start, end), [key]);
        notes.push(toNote(key, term));
        position = end;
      });
      return add(span.text.slice(position));
    });
    return notes.length > 0 ? { ...block, children, markDefs: [...markDefs, ...notes] } : block;
  });
};

export { markTerms, markTermsInBlocks };
