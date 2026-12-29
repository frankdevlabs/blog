import React, { createContext, useContext } from "react"; // eslint-disable-line no-unused-vars
import PortableText from "./portable-text";

const NotesContext = createContext([]);

/* The notes that the text of this block really uses, in the order of the text. */
const getNotes = ({ children, markDefs }) => {
  const usedKeys = [...new Set((children || []).flatMap(({ marks }) => marks || []))];
  return usedKeys
    .map((key) => (markDefs || []).find(({ _key }) => _key === key))
    .filter((mark) => mark && mark._type === "note");
};

const getLabel = (notes, index) => (notes.length > 1 ? `Noot ${index + 1}` : "Noot");

/* Shows a block of text, followed by its notes. */
export const BlockWithNotes = ({ node, children }) => {
  const notes = getNotes(node);
  if (notes.length === 0) return children;
  return (
    <NotesContext.Provider value={notes}>
      {children}
      {notes.map((note, index) => (
        <aside
          key={note._key}
          aria-label={getLabel(notes, index)}
          className="meta"
          css={{
            borderTop: "2px solid var(--color-secondary)",
            paddingTop: "1rem",
            margin: "0 0 2.4rem",
            "li > &": { margin: "1rem 0 1.6rem" },
            // A note of more than one block gets a wrapper: keep its text on the line of the label
            "& > div": { display: "inline" },
          }}
        >
          {getLabel(notes, index)}: <PortableText blocks={note.content} />
        </aside>
      ))}
    </NotesContext.Provider>
  );
};

/* The words in the text that a note belongs to. */
const Note = ({ mark, children }) => {
  const notes = useContext(NotesContext);
  const number = notes.findIndex(({ _key }) => _key === mark._key) + 1;
  return (
    <span css={{ borderBottom: "1px dashed var(--color-secondary)" }}>
      {children}
      {notes.length > 1 && <sup css={{ fontSize: "0.7em", lineHeight: "0" }}>{number}</sup>}
    </span>
  );
};

export default Note;
