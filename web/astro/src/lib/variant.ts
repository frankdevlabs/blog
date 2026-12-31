/*
 * Only for the proof: the same pages are built three times, each with another way of going from
 * one page to the next. The first way has no prefix, the others live under their own folder.
 */
export const VARIANTS = [
  {
    id: "gewoon",
    prefix: "",
    label: "Gewoon",
    text: "Elke klik laadt een nieuwe pagina. De browser haalt die vooraf op, zonder eigen JavaScript.",
  },
  {
    id: "zacht",
    prefix: "/zacht",
    label: "Zacht",
    text: "Als gewoon, met een korte vervaging door de browser zelf, waar de browser dat kan.",
  },
  {
    id: "vloeiend",
    prefix: "/vloeiend",
    label: "Vloeiend",
    text: "De inhoud wisselt zonder herladen, met een korte vervaging. Dit vraagt extra JavaScript.",
  },
] as const;

export type Variant = (typeof VARIANTS)[number];

export const getVariant = (pathname: string): Variant =>
  VARIANTS.find(({ prefix }) => prefix && pathname.startsWith(`${prefix}/`)) || VARIANTS[0];

/* The path of this page without the prefix of its variant. */
export const getPath = (pathname: string) => pathname.slice(getVariant(pathname).prefix.length);

/* A link to another page that stays inside the variant of the current page. */
export const link = (pathname: string, to: string) => getVariant(pathname).prefix + to;
