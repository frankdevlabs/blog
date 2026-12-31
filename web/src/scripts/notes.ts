/*
 * The element <fb-notes>: a block of text with the cards of its notes (see components/Note.tsx for
 * the HTML). It opens the card of a note when the mouse rests on the words, and on a click, tap or
 * key press on the words or their button. There is never more than one card open on the page.
 *
 * The element listens on itself, not on its parts. So it also works when its content is drawn
 * later, as on the page /voorvertoning/.
 */
const GAP = 8;
const OPEN_DELAY = 120;
/* Long enough to move the mouse from the word to its card. */
const CLOSE_DELAY = 250;

/* The element whose card is open now. */
let current: Notes | null = null;

class Notes extends HTMLElement {
  /* The id of the card that is open. */
  private openId: string | null = null;
  /* A pinned card was opened with a click, tap or key, and stays open when the mouse leaves. */
  private isPinned = false;
  private timer: number | undefined;

  connectedCallback() {
    this.addEventListener("click", this.onClick);
    this.addEventListener("pointerover", this.onPointerOver);
    this.addEventListener("pointerout", this.onPointerOut);
    this.addEventListener("focusout", this.onFocusOut);
  }

  disconnectedCallback() {
    this.close();
    this.removeEventListener("click", this.onClick);
    this.removeEventListener("pointerover", this.onPointerOver);
    this.removeEventListener("pointerout", this.onPointerOut);
    this.removeEventListener("focusout", this.onFocusOut);
  }

  private getCard(id: string | null) {
    const card = id ? document.getElementById(id) : null;
    return card && this.contains(card) ? card : null;
  }

  private getWords(id: string | null) {
    return (
      Array.from(this.querySelectorAll<HTMLElement>("[data-note]")).find(
        (words) => words.dataset.note === id,
      ) || null
    );
  }

  /* The words or the card of a note that this element is part of, with the id of the card. */
  private getPart(target: EventTarget | null) {
    if (!(target instanceof Element)) return null;
    const part = target.closest<HTMLElement>("[data-note], .note-card");
    if (!part || !this.contains(part)) return null;
    return { part, id: part.dataset.note || part.id };
  }

  /* Below the words, or above them if the card only fits there. */
  private place = () => {
    const card = this.getCard(this.openId);
    const words = this.getWords(this.openId);
    if (!card || !words) return;
    const block = this.getBoundingClientRect();
    const lines = words.getClientRects();
    const firstLine = lines[0];
    const lastLine = lines[lines.length - 1];
    if (!firstLine) return;
    const fitsBelow = lastLine.bottom + GAP + card.offsetHeight <= window.innerHeight;
    const fitsAbove = firstLine.top - GAP - card.offsetHeight >= 0;
    const above = !fitsBelow && fitsAbove;
    const line = above ? firstLine : lastLine;
    const left = Math.min(line.left - block.left - 20, this.offsetWidth - card.offsetWidth);
    const top = above
      ? line.top - block.top - GAP - card.offsetHeight
      : line.bottom - block.top + GAP;
    card.style.left = `${Math.max(0, left)}px`;
    card.style.top = `${top}px`;
  };

  /* Shows in the HTML which card is open: the card, its words and its button. */
  private mark(id: string | null, isOpen: boolean) {
    const card = this.getCard(id);
    const words = this.getWords(id);
    if (card) card.classList.toggle("is-open", isOpen);
    if (words) {
      words.classList.toggle("is-open", isOpen);
      const button = words.querySelector("button");
      if (button) button.setAttribute("aria-expanded", String(isOpen));
    }
  }

  private show(id: string, isPinned: boolean) {
    window.clearTimeout(this.timer);
    if (current && current !== this) current.close();
    if (this.openId && this.openId !== id) this.mark(this.openId, false);
    const wasOpen = this.openId !== null;
    // eslint-disable-next-line @typescript-eslint/no-this-alias -- remembers which element has the open card
    current = this;
    this.openId = id;
    this.isPinned = isPinned;
    this.mark(id, true);
    this.place();
    if (!wasOpen) {
      window.addEventListener("resize", this.place);
      document.addEventListener("keydown", this.onKeyDown);
      document.addEventListener("pointerdown", this.onPointerDown);
    }
  }

  close = () => {
    window.clearTimeout(this.timer);
    if (current === this) current = null;
    if (!this.openId) return;
    this.mark(this.openId, false);
    this.openId = null;
    this.isPinned = false;
    window.removeEventListener("resize", this.place);
    document.removeEventListener("keydown", this.onKeyDown);
    document.removeEventListener("pointerdown", this.onPointerDown);
  };

  private onClick = (event: MouseEvent) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    if (target.closest(".note-close")) {
      this.close();
      return;
    }
    const words = target.closest("[data-note-toggle]") && this.getPart(target);
    if (!words) return;
    if (this.openId === words.id && this.isPinned) {
      this.close();
      return;
    }
    this.show(words.id, true);
    /* A click without a mouse button comes from the keyboard: go on reading in the card. */
    const card = this.getCard(words.id);
    if (event.detail === 0 && card) card.focus({ preventScroll: true });
  };

  /* Only for a mouse: a tap also sends these events, right before its click. */
  private onPointerOver = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const over = this.getPart(event.target);
    if (!over || over.part.contains(event.relatedTarget as Node | null)) return;
    window.clearTimeout(this.timer);
    if (this.openId !== over.id) {
      this.timer = window.setTimeout(() => this.show(over.id, false), OPEN_DELAY);
    }
  };

  private onPointerOut = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const out = this.getPart(event.target);
    if (!out || out.part.contains(event.relatedTarget as Node | null)) return;
    window.clearTimeout(this.timer);
    if (this.openId && !this.isPinned) this.timer = window.setTimeout(this.close, CLOSE_DELAY);
  };

  /* Close the card when the keyboard moves on to the text behind it. */
  private onFocusOut = (event: FocusEvent) => {
    const card = event.target instanceof Element ? event.target.closest(".note-card") : null;
    const next = event.relatedTarget as Node | null;
    if (card && this.contains(card) && next && !card.contains(next)) this.close();
  };

  private onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape") return;
    const card = this.getCard(this.openId);
    const words = this.getWords(this.openId);
    if (card && card.contains(document.activeElement)) {
      const button = words && words.querySelector("button");
      if (button) button.focus();
    }
    this.close();
  };

  private onPointerDown = (event: PointerEvent) => {
    const target = event.target as Node | null;
    const parts = [this.getCard(this.openId), this.getWords(this.openId)];
    if (!parts.some((part) => part && part.contains(target))) this.close();
  };
}

if (!customElements.get("fb-notes")) customElements.define("fb-notes", Notes);
