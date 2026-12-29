/**
 * The digital legislation that the blog follows, in display order.
 *
 * The texts are updated by hand: take the state from STATUS.md and docs/what-changed.md in the
 * repository of the file, and change AS_OF along with it. Everything after AS_OF counts as not
 * happened yet in the timelines.
 *
 * - `topics` holds the ids from src/lib/topics.js of the articles that show the file in the sidebar.
 * - `page` holds the content of the page /dossiers/<id>/. A file without `page` links to GitHub.
 *
 * Readers do not all know how a European law is made. So always say what is law today and what is
 * only a plan, and use "Raad" and "Parlement" only where the page explains who they are.
 *
 * This file is CommonJS because gatsby-node.js reads it as well.
 */
const aiOmnibus = require("./ai-omnibus");
const digitaleOmnibus = require("./digitale-omnibus");

const AS_OF = "2026-12-28";

const DOSSIERS = [
  {
    id: "ai-omnibus",
    title: "AI-omnibus",
    repository: "https://github.com/frankdevlabs/ai-omnibus-2025-0359",
    status: "Wet, van kracht",
    summary: "Past de AI Act aan: latere data voor hoogrisico-AI en een verbod op uitkleedapps.",
    next: {
      date: "2 december 2027",
      text: "De regels voor hoogrisico-AI gaan gelden. AI in producten volgt op 2 augustus 2028.",
    },
    topics: ["ai"],
    page: aiOmnibus,
  },
  {
    id: "digitale-omnibus",
    title: "Digitale omnibus",
    repository: "https://github.com/frankdevlabs/digital-omnibus-2025-0360",
    status: "Voorstel, nog geen wet",
    summary: "Wil de AVG, de cookieregels en de meldplicht voor datalekken aanpassen.",
    next: {
      date: "Februari 2027",
      text: "Stemming in de commissies van het Europees Parlement. De datum is gemeld, niet bevestigd.",
    },
    topics: ["privacyrecht", "cookies-advertenties"],
    page: digitaleOmnibus,
  },
  {
    id: "cloud-and-ai-development-act",
    title: "Cloud and AI Development Act",
    repository: "https://github.com/frankdevlabs/cada-2026-0138",
    status: "Voorstel, nog geen wet",
    summary: "Nieuwe regels voor cloudgebruik door de overheid en voor datacenters.",
    next: {
      date: "15 en 16 maart 2027",
      text: "Stemming in de commissies van het Europees Parlement. De datum is voorlopig.",
    },
    topics: ["ai"],
  },
  {
    id: "chips-act",
    title: "Chips Act 2.0",
    repository: "https://github.com/frankdevlabs/chips-act-2026-0139",
    status: "Voorstel, nog geen wet",
    summary:
      "Moet de Chips Act uit 2023 vervangen, met kortere termijnen voor vergunningen en meer vraag naar Europese chips.",
    next: {
      date: "25 of 26 januari 2027",
      text: "Een commissie van het Europees Parlement stemt over haar advies.",
    },
    topics: [],
  },
];

module.exports = { AS_OF, DOSSIERS };
