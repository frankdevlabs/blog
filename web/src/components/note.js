import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import PortableText from "./portable-text";

const NotesContext = createContext(null);

const CARD_WIDTH = 440;
const GAP = 8;
const OPEN_DELAY = 120;
/* Long enough to move the mouse from the word to its card. */
const CLOSE_DELAY = 250;

/* useLayoutEffect logs a warning when the pages are built on the server. */
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Closes the card that is open now, so that there is never more than one on the page. */
let closeOpenCard = null;

/* The notes in this block, in the order of the text. Leaves out notes that no longer belong to any
   words: the editor keeps those behind on empty pieces of text. */
const getNotes = ({ children, markDefs }) => {
  const spans = children || [];
  const usedKeys = [...new Set(spans.flatMap(({ marks }) => marks || []))];
  return usedKeys
    .map((key) => (markDefs || []).find(({ _key }) => _key === key))
    .filter((mark) => mark && mark._type === "note")
    .map((mark) => {
      const words = spans
        .filter(({ marks }) => (marks || []).includes(mark._key))
        .map(({ text }) => text)
        .join("");
      return { ...mark, words: words.trim(), hasSpaceAfter: /\s$/.test(words) };
    })
    .filter(({ words }) => words);
};

/* Below the words, or above them if the card only fits there. */
const getPosition = (block, words, card) => {
  const blockRect = block.getBoundingClientRect();
  const lines = words.getClientRects();
  const firstLine = lines[0];
  const lastLine = lines[lines.length - 1];
  const fitsBelow = lastLine.bottom + GAP + card.offsetHeight <= window.innerHeight;
  const fitsAbove = firstLine.top - GAP - card.offsetHeight >= 0;
  const above = !fitsBelow && fitsAbove;
  const line = above ? firstLine : lastLine;
  const left = Math.min(line.left - blockRect.left - 20, block.offsetWidth - card.offsetWidth);
  return {
    left: Math.max(0, left),
    top: above
      ? line.top - blockRect.top - GAP - card.offsetHeight
      : line.bottom - blockRect.top + GAP,
  };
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

const NoteCard = ({ note, id, isOpen, blockRef, wordsRef, cardRef, onClose, ...events }) => {
  const [position, setPosition] = useState({ left: 0, top: 0 });

  useBrowserLayoutEffect(() => {
    if (!isOpen) return undefined;
    const place = () =>
      setPosition(getPosition(blockRef.current, wordsRef.current[note._key], cardRef.current));
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [isOpen, note._key, blockRef, wordsRef, cardRef]);

  return (
    <div
      {...events}
      ref={isOpen ? cardRef : null}
      id={id}
      role="dialog"
      aria-label={`Noot bij: ${note.words}`}
      tabIndex="-1"
      style={position}
      css={{
        display: isOpen ? "block" : "none",
        position: "absolute",
        zIndex: "5",
        width: `min(${CARD_WIDTH}px, 100%)`,
        background: "var(--color-modalBackground)",
        color: "var(--color-primary)",
        border: "1px solid var(--color-line)",
        borderTop: "4px solid var(--color-secondary)",
        borderRadius: "5px",
        boxShadow: "0 10px 32px rgba(9, 25, 43, 0.2)",
        padding: "1.4rem 4.8rem 1.8rem 2rem",
        fontFamily: "Ubuntu, sans-serif",
        fontSize: "1.6rem",
        fontWeight: "400",
        lineHeight: "1.55",
        outline: "none",
        "& p": { margin: "0" },
        "& p:empty": { display: "none" },
        "& p + p, & ul, & ol": { margin: "1rem 0 0" },
        // On paper and without JavaScript there is nothing to open: show the note below the text
        "@media print, (scripting: none)": {
          display: "block",
          position: "static",
          width: "auto",
          border: "0",
          borderTop: "2px solid var(--color-secondary)",
          borderRadius: "0",
          boxShadow: "none",
          background: "none",
          padding: "1rem 0 0",
          margin: "0 0 2.4rem",
          fontSize: "1.5rem",
        },
      }}
    >
      <div
        css={{
          display: "none",
          "@media print, (scripting: none)": {
            display: "block",
            fontWeight: "500",
            marginBottom: "0.4rem",
          },
        }}
      >
        Noot bij ‘{note.words}’
      </div>
      <PortableText blocks={note.content} />
      <button
        type="button"
        aria-label="Sluit noot"
        onClick={onClose}
        css={{
          position: "absolute",
          top: "0",
          right: "0",
          width: "44px",
          height: "44px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-accent)",
          "@media print, (scripting: none)": { display: "none" },
        }}
      >
        <CloseIcon />
      </button>
    </div>
  );
};

/* Shows a block of text with the cards of its notes. The cards come after the block, because a note
   can hold paragraphs and lists, and those may not be inside a paragraph. */
export const BlockWithNotes = ({ node, children }) => {
  const notes = getNotes(node);
  if (notes.length === 0) return children;
  return <Notes notes={notes}>{children}</Notes>;
};

const Notes = ({ notes, children }) => {
  const baseId = useId();
  /* A pinned card was opened with a click, tap or key, and stays open when the mouse leaves. */
  const [open, setOpen] = useState({ key: null, isPinned: false });
  const blockRef = useRef(null);
  const cardRef = useRef(null);
  const wordsRef = useRef({});
  const buttonsRef = useRef({});
  const timer = useRef(null);
  const moveFocus = useRef(false);

  const close = useCallback(() => {
    clearTimeout(timer.current);
    if (closeOpenCard === close) closeOpenCard = null;
    setOpen({ key: null, isPinned: false });
  }, []);

  const show = (key, isPinned) => {
    clearTimeout(timer.current);
    if (closeOpenCard && closeOpenCard !== close) closeOpenCard();
    closeOpenCard = close;
    setOpen({ key, isPinned });
  };

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      if (closeOpenCard === close) closeOpenCard = null;
    },
    [close],
  );

  useEffect(() => {
    if (!open.key) return undefined;
    if (moveFocus.current) {
      moveFocus.current = false;
      cardRef.current.focus({ preventScroll: true });
    }
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (cardRef.current && cardRef.current.contains(document.activeElement)) {
        buttonsRef.current[open.key].focus();
      }
      close();
    };
    const onPointerDown = ({ target }) => {
      const parts = [cardRef.current, wordsRef.current[open.key], buttonsRef.current[open.key]];
      if (!parts.some((part) => part && part.contains(target))) close();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open.key, close]);

  /* Only for a mouse: a tap also sends these events, right before its click. */
  const getHoverEvents = (key) => ({
    onPointerEnter: ({ pointerType }) => {
      if (pointerType !== "mouse") return;
      clearTimeout(timer.current);
      if (open.key !== key) timer.current = setTimeout(() => show(key, false), OPEN_DELAY);
    },
    onPointerLeave: ({ pointerType }) => {
      if (pointerType !== "mouse") return;
      clearTimeout(timer.current);
      if (open.key && !open.isPinned) timer.current = setTimeout(close, CLOSE_DELAY);
    },
  });

  const toggle = (key) => (event) => {
    if (open.key === key && open.isPinned) return close();
    // A click without a mouse button comes from the keyboard: go on reading in the card
    moveFocus.current = event.detail === 0;
    if (moveFocus.current && open.key === key) cardRef.current.focus({ preventScroll: true });
    return show(key, true);
  };

  /* Close the card when the keyboard moves on to the text behind it. */
  const onBlur = ({ currentTarget, relatedTarget }) => {
    if (relatedTarget && !currentTarget.contains(relatedTarget)) close();
  };

  return (
    <NotesContext.Provider
      value={{ notes, baseId, openKey: open.key, wordsRef, buttonsRef, getHoverEvents, toggle }}
    >
      <div ref={blockRef} css={{ position: "relative" }}>
        {children}
        {notes.map((note) => (
          <NoteCard
            key={note._key}
            note={note}
            id={`${baseId}${note._key}`}
            isOpen={open.key === note._key}
            blockRef={blockRef}
            wordsRef={wordsRef}
            cardRef={cardRef}
            onClose={close}
            onBlur={onBlur}
            {...getHoverEvents(note._key)}
          />
        ))}
      </div>
    </NotesContext.Provider>
  );
};

/* Some notes include the space after the words. That space belongs after the button. */
const trimEnd = (children) =>
  React.Children.toArray(children).map((child, index, all) =>
    index === all.length - 1 && typeof child === "string" ? child.trimEnd() : child,
  );

/* The text inside bold words or a link. The library that renders the text of an article keeps it
   in `node.children`, not in `children`. */
const getInner = ({ props }) => props.children || (props.node && props.node.children);

const withInner = (element, key, inner) =>
  element.props.children
    ? React.cloneElement(element, { key }, inner)
    : React.cloneElement(element, { key, node: { ...element.props.node, children: inner } });

/* Splits the words of a note in two: what comes before the last word, and the last word. A word
   ends at a space or a hyphen, the places where a line can break. The last word can sit inside
   bold words or a link, so this looks inside the last element as well. Without a last word that it
   can find, everything is in the first part. */
const splitLastWord = (children) => {
  const all = trimEnd(children);
  const last = all[all.length - 1];
  const before = all.slice(0, -1);
  if (typeof last === "string") {
    const start = last.search(/[^\s-]+-*$/);
    if (start <= 0) return [before, last];
    return [[...before, last.slice(0, start)], last.slice(start)];
  }
  if (React.isValidElement(last) && getInner(last)) {
    const [head, tail] = splitLastWord(getInner(last));
    if (!tail) return [all, null];
    const first = head.length > 0 && withInner(last, `${last.key}head`, head);
    return [first ? [...before, first] : before, withInner(last, `${last.key}tail`, tail)];
  }
  return [all, null];
};

const BUTTON_SIZE = "24px";

/* The words in the text that a note belongs to, and the button that opens the note. The words are
   not a button themselves, because a button does not wrap to the next line. */
const Note = ({ mark, children }) => {
  const context = useContext(NotesContext);
  const note = context && context.notes.find(({ _key }) => _key === mark._key);
  if (!note) return children;
  const { baseId, openKey, wordsRef, buttonsRef, getHoverEvents, toggle } = context;
  const key = note._key;
  const isOpen = openKey === key;
  const [head, tail] = splitLastWord(children);
  const wordsStyle = {
    borderBottom: "1.5px dashed var(--color-accent)",
    background: isOpen ? "var(--color-tint)" : "transparent",
    cursor: "pointer",
    "@media print, (scripting: none)": { cursor: "auto" },
  };
  return (
    <>
      <span
        ref={(element) => {
          wordsRef.current[key] = element;
        }}
        {...getHoverEvents(key)}
      >
        {head.length > 0 && (
          <span onClick={toggle(key)} css={wordsStyle}>
            {head}
          </span>
        )}
        {/* A line never breaks between the last word and the button, so the button always stands
            right after the words, inside the text column. */}
        <span css={{ whiteSpace: "nowrap" }}>
          {tail && (
            <span onClick={toggle(key)} css={wordsStyle}>
              {tail}
            </span>
          )}
          <button
            ref={(element) => {
              buttonsRef.current[key] = element;
            }}
            type="button"
            aria-label={`Noot bij: ${note.words}`}
            aria-expanded={isOpen}
            aria-controls={`${baseId}${key}`}
            onClick={toggle(key)}
            css={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: BUTTON_SIZE,
              height: BUTTON_SIZE,
              margin: "-6px 0",
              position: "relative",
              top: "1px",
              "@media print, (scripting: none)": { display: "none" },
            }}
          >
            <span
              aria-hidden="true"
              css={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                border: "1.5px solid var(--color-accent)",
                background: isOpen ? "var(--color-accent)" : "transparent",
                color: isOpen ? "var(--color-background)" : "var(--color-accent)",
                fontFamily: "Ubuntu, sans-serif",
                fontSize: "1.1rem",
                fontStyle: "normal",
                fontWeight: "700",
                lineHeight: "1",
              }}
            >
              i
            </span>
          </button>
        </span>
      </span>
      {note.hasSpaceAfter && " "}
    </>
  );
};

export default Note;
