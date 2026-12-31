export type Block = { _type: string; _key?: string; [key: string]: unknown };

/* The words of a text from Sanity, without its layout. */
export const toPlainText = (blocks?: Block[] | null, separator = "\n\n") =>
  (blocks || [])
    .map((block) => {
      const children = block.children as { text?: string }[] | undefined;
      if (block._type !== "block" || !children) return "";
      return children.map((child) => child.text).join("");
    })
    .join(separator);
