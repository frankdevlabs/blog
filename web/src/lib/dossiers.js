/**
 * The rules that turn a dossier from the CMS into what the pages show.
 *
 * A dossier reaches the website in two ways: from Sanity when the website is built (the query is in
 * sanity.ts), and straight from the Studio on the page /voorvertoning/. `fromStudio` gives a document
 * from the Studio the form that the build reads, and `toView` turns that form into what the
 * components show. So the components know one form only.
 *
 * `today` is the date of the build, as "yyyy-mm-dd". A page is the same for every visitor, whatever
 * the clock of the visitor says, and the daily build keeps the dates right.
 *
 * Readers do not all know how a European law is made. So the labels always say what is law today
 * and what is only a plan.
 *
 * The lists hold the same values as studio/schemas/dossierOptions.js. A test compares the two.
 *
 * This file is plain JavaScript, so that the tests can read it without a build.
 */
import { markTerms } from "./terms.js";
import { getTopicIds } from "./topics.js";

const STATUSES = {
  proposal: "Voorstel, nog geen wet",
  agreed: "Akkoord, nog geen wet",
  lawPartly: "Wet, geldt deels",
  law: "Wet, van kracht",
};

/* `isLaw` says whether the text is adopted law. The page shows law heavier than a plan. */
const POSITIONS = {
  before: { label: "Zo was het", isLaw: false },
  current: { label: "Dit geldt nu", isLaw: true },
  upcoming: { label: "Dit geldt later", isLaw: true },
  commission: { label: "Dit wil de Commissie, nog geen wet", isLaw: false },
  council: { label: "Dit wil de Raad, nog geen wet", isLaw: false },
  parliament: { label: "Dit wil het Parlement, nog geen wet", isLaw: false },
};

/* What the page says after the text of a moment whose date is not confirmed. */
const CERTAINTIES = {
  provisional: "De datum is voorlopig.",
  reported: "De datum is gemeld, niet bevestigd.",
};

const ROUTE_STEPS = [
  { name: "proposal", title: "Voorstel" },
  { name: "council", title: "Positie Raad" },
  { name: "parliament", title: "Positie Parlement" },
  { name: "negotiation", title: "Onderhandeling" },
  { name: "adopted", title: "Vastgesteld" },
  { name: "applicable", title: "Van toepassing" },
];

const STEP_STATES = ["done", "busy", "open"];

const QUARTERS = ["eerste", "tweede", "derde", "vierde"];

const capitalize = (text) => (text ? text[0].toUpperCase() + text.slice(1) : text);

const formatDate = (date, options) =>
  new Date(date).toLocaleDateString("nl-NL", { timeZone: "UTC", ...options });

const pad = (number) => String(number).padStart(2, "0");

/* The date of the build, in the time zone of the readers. */
const getToday = (now = new Date()) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Amsterdam" }).format(now);

/* Writes a date as precisely as it is known: "2 december 2027", "februari 2027" or
   "tweede kwartaal 2027". A moment can bring its own wording, such as "25 of 26 januari 2027". */
const writeDate = (date, precision = "day", label) => {
  if (label) return label;
  if (!date) return "";
  if (precision === "quarter") {
    return `${QUARTERS[Math.floor((Number(date.slice(5, 7)) - 1) / 3)]} kwartaal ${date.slice(0, 4)}`;
  }
  if (precision === "month") return formatDate(date, { month: "long", year: "numeric" });
  return formatDate(date, { day: "numeric", month: "long", year: "numeric" });
};

/* The last day of the month or the quarter of a date that is not known to the day. */
const getLastDay = (date, precision = "day") => {
  if (precision !== "month" && precision !== "quarter") return date;
  const year = Number(date.slice(0, 4));
  const month = Number(date.slice(5, 7));
  const lastMonth = precision === "quarter" ? Math.ceil(month / 3) * 3 : month;
  const lastDay = new Date(Date.UTC(year, lastMonth, 0)).getUTCDate();
  return `${year}-${pad(lastMonth)}-${pad(lastDay)}`;
};

/* A day is over on the day itself. A month or a quarter is over on its last day. */
const isPast = ({ date, precision }, today) => getLastDay(date, precision) <= today;

const getDossierPath = ({ slug }) => `/dossiers/${(slug || {}).current || slug}/`;

const getStatus = ({ status }) => STATUSES[status] || "";

const byDate = (a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0);

/* The moments with a date and a text, in the order of time. */
const getMoments = ({ timeline }) =>
  (timeline || []).filter((moment) => moment && moment.date && moment.text).sort(byDate);

const isWebLink = (href) => /^https?:\/\//i.test(href || "");

/* The links of a list that a reader can follow: a title and an address on the web. */
const getLinks = (links) =>
  (links || []).filter((link) => link && link.title && isWebLink(link.href));

const writeMoment = (moment) => ({
  key: moment._key || `${moment.date} ${moment.text}`,
  date: moment.date,
  label: capitalize(writeDate(moment.date, moment.precision, moment.label)),
  text: [moment.text, CERTAINTIES[moment.certainty]].filter(Boolean).join(" "),
  links: getLinks(moment.links),
});

/* The timeline of the page: what is over, and what is still to come. */
const getTimeline = (dossier, today) => {
  const moments = getMoments(dossier);
  return {
    past: moments.filter((moment) => isPast(moment, today)).map(writeMoment),
    future: moments.filter((moment) => !isPast(moment, today)).map(writeMoment),
  };
};

/**
 * The next step on the card of a dossier.
 *
 * It is the moment that the editor marked. If that moment is over, it is the first moment after it,
 * so that a card never calls a day that is gone the next step. A dossier without a marked moment
 * shows its own sentence, without a date.
 */
const getNextStep = (dossier, today) => {
  const moments = getMoments(dossier);
  const marked = moments.find(({ isNext }) => isNext);
  const next =
    marked && isPast(marked, today)
      ? moments.find((moment) => !isPast(moment, today) && byDate(marked, moment) <= 0)
      : marked;
  if (next) {
    const { label, text } = writeMoment(next);
    return { date: label, text };
  }
  return dossier.nextStepText ? { date: null, text: dossier.nextStepText } : null;
};

/* The label of a text under "Wat verandert er". Law that applies from a date says so, and says
   "sinds" once that date is over. */
const getPositionLabel = ({ label, date }, today) => {
  const position = POSITIONS[label];
  if (!position) return null;
  if (label !== "upcoming" || !date) return position;
  const applies = isPast({ date }, today) ? "Dit geldt sinds" : "Dit geldt vanaf";
  return { ...position, label: `${applies} ${writeDate(date)}` };
};

/**
 * Where the dossier stands.
 *
 * A proposal shows the six steps from proposal to law. A law shows when which part applies: the
 * moments of the timeline that the editor marked for it.
 */
const getRoute = (dossier, today) => {
  if (dossier.kind === "law") {
    const moments = getMoments(dossier).filter(({ isMilestone }) => isMilestone);
    if (moments.length === 0) return null;
    const next = moments.find((moment) => !isPast(moment, today));
    return {
      kind: "milestones",
      items: moments.map((moment) => ({
        ...writeMoment(moment),
        state: isPast(moment, today) ? "done" : "open",
        isNext: moment === next,
      })),
    };
  }
  const steps = dossier.routeSteps || {};
  if (!ROUTE_STEPS.some(({ name }) => STEP_STATES.includes(steps[name]))) return null;
  return {
    kind: "steps",
    items: ROUTE_STEPS.map(({ name, title }) => ({
      key: name,
      title,
      state: STEP_STATES.includes(steps[name]) ? steps[name] : "open",
    })),
  };
};

/* A link from the CMS is shown only when it goes to a website. */
const TRACKER_NOTE = "De links naar de wetteksten gaan naar mijn dossier op GitHub, in het Engels.";

/* "Wat verandert er": per topic the rule of today or the old rule, and next to it the positions or
   the new rule. `write` marks the terms in a text. */
const getChanges = (dossier, today, write) => {
  const topics = (dossier.changes || [])
    .filter((topic) => topic && topic.title)
    .map((topic) => ({
      ...topic,
      href: isWebLink(topic.href) ? topic.href : null,
      positions: (topic.positions || []).filter(
        (position) => position && position.text && POSITIONS[position.label],
      ),
    }))
    .filter(({ positions }) => positions.length > 0);
  // The intro comes first on the page, so its terms are marked first
  const intro = [dossier.changesIntro, topics.some(({ href }) => href) && TRACKER_NOTE]
    .filter(Boolean)
    .join(" ");
  return {
    heading: dossier.changesHeading || "Wat verandert er?",
    intro: intro ? write(intro) : null,
    items: topics.map(({ _key, title, href, positions }) => ({
      key: _key || title,
      title,
      href,
      positions: positions.map((position) => ({
        key: position._key || position.label,
        ...getPositionLabel(position, today),
        text: write(position.text),
      })),
    })),
  };
};

/* What a link to a dossier shows: beside an article and under "Verwante dossiers". */
const toLink = (dossier) => ({
  id: dossier.id || dossier._id,
  path: getDossierPath(dossier),
  title: dossier.title,
  status: getStatus(dossier),
  summary: dossier.summary,
});

/* What the card of a dossier shows: on the homepage and on /dossiers/. */
const toCard = (dossier, today) => ({
  ...toLink(dossier),
  kind: dossier.kind,
  next: getNextStep(dossier, today),
  updatedOn: writeDate(dossier.updatedOn),
  topicIds: getTopicIds(dossier.topics),
});

/**
 * What the page of a dossier shows. A part without content is empty here, and the page leaves an
 * empty part out.
 *
 * `terms` are the terms from the CMS. Their explanation goes with the first place in a part of the
 * page where the term is used.
 */
/**
 * @param {Record<string, any>} dossier
 * @param {{ today: string, terms?: object[] }} options
 */
const toView = (dossier, { today, terms = [] }) => {
  const inPart = () => {
    const used = new Set();
    return (text) => ({ text, block: markTerms(text, terms, used) });
  };
  const inRoute = inPart();
  const inAudiences = inPart();
  const inChanges = inPart();
  const route = getRoute(dossier, today);

  return {
    ...toCard(dossier, today),
    officialId: dossier.officialId,
    name: dossier.title,
    pageTitle: dossier.seoTitle || dossier.title,
    seoDescription: dossier.seoDescription || dossier.summary,
    lead: dossier.lead,
    route: route && {
      ...route,
      heading: dossier.routeHeading,
      explanation: dossier.routeExplanation && inRoute(dossier.routeExplanation),
    },
    keyPoints: (dossier.keyPoints || []).filter(Boolean),
    audiences: (dossier.audiences || [])
      .filter((audience) => audience && audience.title && audience.text)
      .map(({ _key, title, text }) => ({ key: _key || title, title, text: inAudiences(text) })),
    changes: getChanges(dossier, today, inChanges),
    timeline: getTimeline(dossier, today),
    today: writeDate(today),
    body: dossier.body || null,
    articles: (dossier.articles || []).filter(
      (post) =>
        post &&
        (post.datedSlug || post.externalUrl) &&
        (!post.publishedAt || post.publishedAt.slice(0, 10) <= today),
    ),
    related: (dossier.related || []).filter((other) => other && other.slug).map(toLink),
    sources: (dossier.sources || []).filter((source) => source && isWebLink(source.href)),
  };
};

const withoutDraft = (id) => (id || "").replace(/^drafts\./, "");

/**
 * Gives a document from the Studio the form of a dossier that the build reads from Sanity.
 *
 * `linked` holds the documents that the dossier refers to: categories, posts and other dossiers.
 * A reference to a document that is not there is left out.
 */
const fromStudio = (document, linked = []) => {
  const byId = new Map(linked.filter(Boolean).map((other) => [withoutDraft(other._id), other]));
  const resolve = (references) =>
    (references || [])
      .map((reference) => byId.get(withoutDraft((reference || {})._ref)))
      .filter(Boolean);

  return {
    ...document,
    id: withoutDraft(document._id),
    topics: resolve(document.topics),
    related: resolve(document.related).map((other) => ({ ...other, id: withoutDraft(other._id) })),
    articles: resolve(document.articles)
      .filter(({ publishedAt, slug }) => publishedAt && slug && slug.current)
      .map((post) => ({
        id: withoutDraft(post._id),
        title: post.title,
        externalUrl: post.externalUrl,
        datedSlug: `/blog/${post.publishedAt.slice(0, 4)}/${post.publishedAt.slice(5, 7)}/${post.slug.current}/`,
        dateString: writeDate(post.publishedAt.slice(0, 10)),
        publishedAt: post.publishedAt,
        readingTimeInMinutes: post.readingTimeInMinutes,
      })),
  };
};

export {
  CERTAINTIES,
  POSITIONS,
  ROUTE_STEPS,
  STATUSES,
  fromStudio,
  getDossierPath,
  getLastDay,
  getNextStep,
  getPositionLabel,
  getRoute,
  getTimeline,
  getToday,
  isPast,
  toCard,
  toLink,
  toView,
  writeDate,
};
