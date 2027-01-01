import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useId,
  type ReactElement,
  type ReactNode,
} from "react";
import PortableText from "./PortableText";

/*
 * A note is an explanation that belongs to some words of a text. This file writes the HTML: the
 * words with a small button, and after the block of text a card with the note. Opening and closing
 * the card is the work of the element <fb-notes>, in src/scripts/notes.ts. Without that script, and
 * on paper, the notes stand below their block of text (see notes.css).
 */

/* A piece of a block of text is a run of words, or something else that stands in the line. */
type Span = { _type?: string; text?: unknown; marks?: unknown };
type MarkDef = { _key: string; _type: string; content?: unknown };
type Block = { children?: Span[]; markDefs?: MarkDef[] };

const marksOf = ({ marks }: Span): string[] => (Array.isArray(marks) ? marks : []);
const textOf = ({ text }: Span) => (typeof text === "string" ? text : "");
type NoteDef = MarkDef & { words: string; hasSpaceAfter: boolean };

const NotesContext = createContext<{ block: Block; baseId: string; notes: NoteDef[] } | null>(null);

/* The notes in this block, in the order of the text. Leaves out notes that no longer belong to any
   words: the editor keeps those behind on empty pieces of text. */
const getNotes = ({ children, markDefs }: Block): NoteDef[] => {
  const spans = children || [];
  const usedKeys = [...new Set(spans.flatMap(marksOf))];
  return usedKeys
    .map((key) => (markDefs || []).find(({ _key }) => _key === key))
    .filter((mark) => mark !== undefined && mark._type === "note")
    .map((mark) => {
      const words = spans
        .filter((span) => marksOf(span).includes(mark!._key))
        .map(textOf)
        .join("");
      return { ...mark!, words: words.trim(), hasSpaceAfter: /\s$/.test(words) };
    })
    .filter(({ words }) => words);
};

const CloseIcon = () => (
  <svg
    aria-hidden="true"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <path d="M2 2l10 10M12 2 2 12" />
  </svg>
);

/* Shows a block of text with the cards of its notes. The cards come after the block, because a note
   can hold paragraphs and lists, and those may not be inside a paragraph. */
export const BlockWithNotes = ({ block, children }: { block: Block; children: ReactNode }) => {
  const parent = useContext(NotesContext);
  const baseId = useId();
  const notes = getNotes(block);
  /* A list item with its own style passes here twice, for the same block. */
  if (notes.length === 0 || (parent && parent.block === block)) return children;
  return (
    <NotesContext.Provider value={{ block, baseId, notes }}>
      <fb-notes>
        {children}
        {notes.map((note) => (
          <div
            key={note._key}
            id={`${baseId}${note._key}`}
            className="note-card"
            role="dialog"
            aria-label={`Noot bij: ${note.words}`}
            tabIndex={-1}
          >
            <div className="note-card-title">Noot bij ‘{note.words}’</div>
            <PortableText value={note.content as never} />
            <button type="button" className="note-close" aria-label="Sluit noot">
              <CloseIcon />
            </button>
          </div>
        ))}
      </fb-notes>
    </NotesContext.Provider>
  );
};

/* Some notes include the space after the words. That space belongs after the button. */
const trimEnd = (children: ReactNode) =>
  Children.toArray(children).map((child, index, all) =>
    index === all.length - 1 && typeof child === "string" ? child.trimEnd() : child,
  );

type WithChildren = ReactElement<{ children?: ReactNode }>;

/* Of a word with more letters than this, only the end stays with the button. */
const LONG_WORD = 16;
const LETTERS_AT_BUTTON = 8;

/* Splits the words of a note in two: what comes before the last word, and the last word. A word
   ends at a space or a hyphen, the places where a line can break. The last word can sit inside
   bold words or a link, so this looks inside the last element as well. Without a last word that it
   can find, everything is in the first part.

   A long word such as "verwerkingsverantwoordelijke" is wider than a narrow screen once the button
   stands after it. So only its last letters go in the second part, and the rest can still break. */
const splitLastWord = (children: ReactNode): [ReactNode[], ReactNode] => {
  const all = trimEnd(children);
  const last = all[all.length - 1];
  const before = all.slice(0, -1);
  if (typeof last === "string") {
    const wordStart = last.search(/[^\s-]+-*$/);
    const isLong = wordStart >= 0 && last.length - wordStart > LONG_WORD;
    const start = isLong ? last.length - LETTERS_AT_BUTTON : wordStart;
    if (start <= 0) return [before, last];
    return [[...before, last.slice(0, start)], last.slice(start)];
  }
  if (isValidElement(last) && (last as WithChildren).props.children) {
    const element = last as WithChildren;
    const [head, tail] = splitLastWord(element.props.children);
    if (!tail) return [all, null];
    const first = head.length > 0 && cloneElement(element, { key: `${element.key}head` }, head);
    return [
      first ? [...before, first] : before,
      cloneElement(element, { key: `${element.key}tail` }, tail),
    ];
  }
  return [all, null];
};

/* The words in the text that a note belongs to, and the button that opens the note. The words are
   not a button themselves, because a button does not wrap to the next line. */
const Note = ({ markKey, children }: { markKey?: string; children: ReactNode }) => {
  const context = useContext(NotesContext);
  const note = context && context.notes.find(({ _key }) => _key === markKey);
  if (!context || !note) return children;
  const id = `${context.baseId}${note._key}`;
  const [head, tail] = splitLastWord(children);
  return (
    <>
      <span className="note-words" data-note={id}>
        {head.length > 0 && (
          <span className="note-text" data-note-toggle>
            {head}
          </span>
        )}
        {/* A line never breaks between the last word and the button, so the button always stands
            right after the words, inside the text column. */}
        <span className="note-nowrap">
          {tail && (
            <span className="note-text" data-note-toggle>
              {tail}
            </span>
          )}
          <button
            type="button"
            className="note-button"
            data-note-toggle
            aria-label={`Noot bij: ${note.words}`}
            aria-expanded={false}
            aria-controls={id}
          >
            <span aria-hidden="true">i</span>
          </button>
        </span>
      </span>
      {note.hasSpaceAfter && " "}
    </>
  );
};

export default Note;
