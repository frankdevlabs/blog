/**
 * The legislation files on the homepage and next to articles. This list is updated by hand: take the
 * state from STATUS.md in each repository and change LEGISLATION_AS_OF along with it.
 *
 * `topics` holds the ids from src/lib/topics.js of the articles that show the file in the sidebar.
 * "\u00AD" is a soft hyphen, so that long words can break on small screens.
 */
export const LEGISLATION_AS_OF = "28 december 2026";

export const LEGISLATION = [
  {
    title: "AI-omnibus",
    href: "https://github.com/frankdevlabs/ai-omnibus-2025-0359",
    status: "In werking",
    detail:
      "Geldt sinds 27 juli 2026. De regels voor hoogrisico-AI volgen op 2 december 2027 en 2 augustus 2028.",
    topics: ["ai"],
  },
  {
    title: "Digitale omnibus (data en cyber)",
    href: "https://github.com/frankdevlabs/digital-omnibus-2025-0360",
    status: "In onderhandeling",
    detail: "De Raad heeft een onderhandelings\u00ADmandaat, het Parlement nog geen positie.",
    topics: ["privacyrecht", "cookies-advertenties"],
  },
  {
    title: "Cloud and AI Development Act",
    href: "https://github.com/frankdevlabs/cada-2026-0138",
    status: "In onderhandeling",
    detail: "Eerste lezing. De Raad heeft een eerste compromistekst.",
    topics: ["ai"],
  },
  {
    title: "Chips Act 2.0",
    href: "https://github.com/frankdevlabs/chips-act-2026-0139",
    status: "In onderhandeling",
    detail: "Eerste lezing. De Raad werkt aan de tweede compromistekst.",
    topics: [],
  },
  {
    title: "Richtlijn consumenten\u00ADkrediet (CCD2)",
    href: "https://github.com/frankdevlabs/ccd2-2023-2225",
    status: "Wacht op NL-wet",
    detail: "Van toepassing sinds 20 november 2026. De Nederlandse wet ligt bij de Eerste Kamer.",
    topics: [],
  },
  {
    title: "AML-pakket",
    href: "https://github.com/frankdevlabs/aml-package-2024",
    status: "Vastgesteld",
    detail: "Van toepassing vanaf 10 juli 2027.",
    topics: [],
  },
];
