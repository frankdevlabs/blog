import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  CERTAINTIES,
  POSITIONS,
  ROUTE_STEPS,
  STATUSES,
  fromStudio,
  getLastDay,
  getNextStep,
  getPositionLabel,
  getRoute,
  getTimeline,
  getToday,
  isPast,
  toCard,
  toView,
  writeDate,
} from "../src/lib/dossiers.js";

const TODAY = "2026-12-30";

const moment = (date, text, extra = {}) => ({ date, text, precision: "day", ...extra });

test("the lists are those of the Studio", async () => {
  const options = await import(
    pathToFileURL(path.join(import.meta.dirname, "../../studio/schemas/dossierOptions.js"))
  );
  const titles = (list) => Object.fromEntries(list.map(({ title, value }) => [value, title]));

  assert.deepEqual(STATUSES, titles(options.STATUSES));
  assert.deepEqual(
    ROUTE_STEPS,
    options.ROUTE_STEPS.map(({ name, title }) => ({ name, title })),
  );
  assert.deepEqual(
    Object.keys(POSITIONS),
    options.POSITION_LABELS.map(({ value }) => value),
  );
  // The website writes the date itself where the Studio says "vanaf een datum"
  const { upcoming, ...labels } = titles(options.POSITION_LABELS);
  assert.equal(upcoming, "Dit geldt vanaf een datum");
  Object.entries(labels).forEach(([value, title]) => assert.equal(POSITIONS[value].label, title));
  assert.deepEqual(
    ["confirmed", ...Object.keys(CERTAINTIES)],
    options.CERTAINTIES.map(({ value }) => value),
  );
});

test("a date is written as precisely as it is known", () => {
  assert.equal(writeDate("2027-12-02"), "2 december 2027");
  assert.equal(writeDate("2027-02-01", "month"), "februari 2027");
  assert.equal(writeDate("2027-06-30", "quarter"), "tweede kwartaal 2027");
  assert.equal(writeDate("2027-10-01", "quarter"), "vierde kwartaal 2027");
  assert.equal(writeDate("2027-01-25", "day", "25 of 26 januari 2027"), "25 of 26 januari 2027");
});

test("a month and a quarter end on their last day", () => {
  assert.equal(getLastDay("2027-02-01", "month"), "2027-02-28");
  assert.equal(getLastDay("2028-02-10", "month"), "2028-02-29");
  assert.equal(getLastDay("2027-04-01", "quarter"), "2027-06-30");
  assert.equal(getLastDay("2027-12-31", "quarter"), "2027-12-31");
  assert.equal(getLastDay("2027-12-02", "day"), "2027-12-02");
});

test("a moment is over on its day, and a month only on its last day", () => {
  assert.equal(isPast(moment("2026-12-29"), TODAY), true);
  assert.equal(isPast(moment("2026-12-30"), TODAY), true);
  assert.equal(isPast(moment("2026-12-31"), TODAY), false);
  assert.equal(isPast({ date: "2026-12-01", precision: "month" }, TODAY), false);
  assert.equal(isPast({ date: "2026-12-01", precision: "month" }, "2026-12-31"), true);
  assert.equal(isPast({ date: "2026-10-01", precision: "quarter" }, TODAY), false);
});

test("the date of the build is the day in the Netherlands", () => {
  assert.equal(getToday(new Date("2026-12-30T22:30:00Z")), "2026-12-30");
  assert.equal(getToday(new Date("2026-12-30T23:30:00Z")), "2026-12-31");
});

test("a moment keeps the links that a reader can follow", () => {
  const form = { _key: "a", title: "Reactieformulier", href: "https://example.eu/formulier" };
  const { future } = getTimeline(
    {
      timeline: [
        moment("2027-01-08", "Laatste dag om te reageren.", {
          links: [form, { title: "Zonder adres" }, { href: "https://example.eu/" }, null],
        }),
        moment("2027-01-15", "Nog een dag."),
      ],
    },
    TODAY,
  );
  assert.deepEqual(
    future.map(({ links }) => links),
    [[form], []],
  );
});

test("the timeline splits on the date of the build and sorts the moments", () => {
  const timeline = getTimeline(
    {
      timeline: [
        moment("2027-02-01", "Stemming in de commissies.", {
          precision: "month",
          certainty: "reported",
        }),
        moment("2025-11-19", "De Commissie presenteert het voorstel.", { certainty: "confirmed" }),
        moment("2027-06-30", "Het kabinet stuurt het wetsvoorstel.", {
          precision: "quarter",
          certainty: "provisional",
        }),
        { date: "2027-01-01" },
      ],
    },
    TODAY,
  );
  assert.deepEqual(
    timeline.past.map(({ label, text }) => [label, text]),
    [["19 november 2025", "De Commissie presenteert het voorstel."]],
  );
  assert.deepEqual(
    timeline.future.map(({ label, text }) => [label, text]),
    [
      ["Februari 2027", "Stemming in de commissies. De datum is gemeld, niet bevestigd."],
      ["Tweede kwartaal 2027", "Het kabinet stuurt het wetsvoorstel. De datum is voorlopig."],
    ],
  );
});

test("the next step is the marked moment", () => {
  const dossier = {
    timeline: [
      moment("2027-01-08", "Laatste dag om te reageren."),
      moment("2027-12-02", "De regels voor hoogrisico-AI gaan gelden.", { isNext: true }),
    ],
  };
  assert.deepEqual(getNextStep(dossier, TODAY), {
    date: "2 december 2027",
    text: "De regels voor hoogrisico-AI gaan gelden.",
  });
});

test("a marked moment that is over gives way to the first moment after it", () => {
  const dossier = {
    nextStepText: "Nog geen datum.",
    timeline: [
      moment("2027-08-02", "Later."),
      moment("2026-11-01", "Eerder en voorbij."),
      moment("2026-12-02", "Voorbij.", { isNext: true }),
      moment("2027-01-08", "Laatste dag om te reageren."),
    ],
  };
  assert.deepEqual(getNextStep(dossier, TODAY), {
    date: "8 januari 2027",
    text: "Laatste dag om te reageren.",
  });
  assert.deepEqual(getNextStep(dossier, "2028-01-01"), { date: null, text: "Nog geen datum." });
});

test("without a marked moment the card shows the own sentence, or nothing", () => {
  const timeline = [moment("2027-01-08", "Laatste dag om te reageren.")];
  assert.deepEqual(getNextStep({ timeline, nextStepText: "Nog geen datum bekend." }, TODAY), {
    date: null,
    text: "Nog geen datum bekend.",
  });
  assert.equal(getNextStep({ timeline }, TODAY), null);
  assert.equal(getNextStep({}, TODAY), null);
});

test("a label says whether a text is law", () => {
  assert.deepEqual(getPositionLabel({ label: "current" }, TODAY), {
    label: "Dit geldt nu",
    isLaw: true,
  });
  assert.deepEqual(getPositionLabel({ label: "council" }, TODAY), {
    label: "Dit wil de Raad, nog geen wet",
    isLaw: false,
  });
  assert.equal(getPositionLabel({ label: "before" }, TODAY).isLaw, false);
  assert.equal(getPositionLabel({ label: "unknown" }, TODAY), null);
});

test("law that applies later names its date, and says since when once the date is over", () => {
  assert.deepEqual(getPositionLabel({ label: "upcoming" }, TODAY), {
    label: "Dit geldt later",
    isLaw: true,
  });
  assert.deepEqual(getPositionLabel({ label: "upcoming", date: "2027-12-02" }, TODAY), {
    label: "Dit geldt vanaf 2 december 2027",
    isLaw: true,
  });
  assert.equal(
    getPositionLabel({ label: "upcoming", date: "2026-12-02" }, TODAY).label,
    "Dit geldt sinds 2 december 2026",
  );
  // A date on another label is ignored: the Studio hides the field there but keeps its value
  assert.equal(
    getPositionLabel({ label: "current", date: "2027-12-02" }, TODAY).label,
    "Dit geldt nu",
  );
});

test("a proposal shows the six steps", () => {
  const route = getRoute(
    { kind: "proposal", routeSteps: { proposal: "done", council: "busy", parliament: "busy" } },
    TODAY,
  );
  assert.equal(route.kind, "steps");
  assert.deepEqual(
    route.items.map(({ title, state }) => [title, state]),
    [
      ["Voorstel", "done"],
      ["Positie Raad", "busy"],
      ["Positie Parlement", "busy"],
      ["Onderhandeling", "open"],
      ["Vastgesteld", "open"],
      ["Van toepassing", "open"],
    ],
  );
  assert.equal(getRoute({ kind: "proposal" }, TODAY), null);
  assert.equal(getRoute({ kind: "proposal", routeSteps: { proposal: null } }, TODAY), null);
});

test("a law shows when which part applies, and ignores the steps of the proposal it was", () => {
  const dossier = {
    kind: "law",
    routeSteps: { proposal: "done" },
    timeline: [
      moment("2027-12-02", "De regels voor hoogrisico-AI gaan gelden.", { isMilestone: true }),
      moment("2026-07-27", "De wet treedt in werking.", { isMilestone: true }),
      moment("2027-01-08", "Laatste dag om te reageren."),
      moment("2028-08-02", "De regels voor AI in producten gaan gelden.", { isMilestone: true }),
    ],
  };
  const route = getRoute(dossier, TODAY);
  assert.equal(route.kind, "milestones");
  assert.deepEqual(
    route.items.map(({ label, state, isNext }) => [label, state, isNext]),
    [
      ["27 juli 2026", "done", false],
      ["2 december 2027", "open", true],
      ["2 augustus 2028", "open", false],
    ],
  );
  assert.equal(getRoute({ kind: "law", timeline: [moment("2027-01-08", "Iets.")] }, TODAY), null);
});

test("a card holds the status, the next step and the topics of the blog", () => {
  const card = toCard(
    {
      id: "abc",
      slug: { current: "digitale-omnibus" },
      title: "Digitale omnibus",
      kind: "proposal",
      status: "proposal",
      summary: "Wil de AVG aanpassen.",
      updatedOn: "2026-12-28",
      topics: [
        { title: "Privacyrecht" },
        { title: "Cookies & advertenties" },
        { title: "Iets anders" },
      ],
      timeline: [moment("2027-02-01", "Stemming.", { precision: "month", isNext: true })],
    },
    TODAY,
  );
  assert.deepEqual(card, {
    id: "abc",
    path: "/dossiers/digitale-omnibus/",
    title: "Digitale omnibus",
    status: "Voorstel, nog geen wet",
    summary: "Wil de AVG aanpassen.",
    kind: "proposal",
    next: { date: "Februari 2027", text: "Stemming." },
    updatedOn: "28 december 2026",
    updatedDate: "2026-12-28",
    topicIds: ["privacyrecht", "cookies-advertenties"],
  });
});

test("a page leaves out what is empty or not a link to a website", () => {
  const view = toView(
    {
      slug: { current: "epa" },
      title: "European Product Act",
      kind: "proposal",
      status: "proposal",
      summary: "Een zin.",
      updatedOn: "2026-12-30",
      audiences: [{ title: "Softwaremaker" }, null],
      changes: [
        { title: "Zonder teksten", positions: [] },
        {
          title: "Paspoort",
          href: "javascript:alert(1)",
          positions: [
            { label: "current", text: "Zo is het." },
            { label: "commission", text: "" },
            { label: "nonsense", text: "Telt niet." },
          ],
        },
      ],
      sources: [
        { title: "Het voorstel", href: "https://eur-lex.europa.eu/x" },
        { title: "Fout", href: "javascript:alert(1)" },
        { title: "Leeg" },
      ],
      related: [
        { title: "Zonder adres" },
        { title: "AI-omnibus", slug: { current: "ai-omnibus" }, status: "law" },
      ],
    },
    { today: TODAY },
  );
  assert.equal(view.route, null);
  assert.deepEqual(view.keyPoints, []);
  assert.deepEqual(view.audiences, []);
  assert.equal(view.changes.heading, "Wat verandert er?");
  assert.equal(view.changes.items.length, 1);
  assert.equal(view.changes.items[0].href, null);
  assert.deepEqual(
    view.changes.items[0].positions.map(({ label, isLaw, text }) => [label, isLaw, text.text]),
    [["Dit geldt nu", true, "Zo is het."]],
  );
  assert.deepEqual(view.timeline, { past: [], future: [] });
  assert.deepEqual(view.sources, [{ title: "Het voorstel", href: "https://eur-lex.europa.eu/x" }]);
  assert.deepEqual(view.related, [
    {
      id: undefined,
      path: "/dossiers/ai-omnibus/",
      title: "AI-omnibus",
      status: "Wet, van kracht",
      summary: undefined,
    },
  ]);
  assert.equal(view.pageTitle, "European Product Act");
  assert.equal(view.seoDescription, "Een zin.");
  assert.equal(view.body, null);
});

test("a term is explained at its first place in each part of the page", () => {
  const terms = [
    { _id: "term-raad", title: "Raad", explanation: "De ministers van de lidstaten." },
  ];
  const view = toView(
    {
      slug: { current: "x" },
      kind: "proposal",
      routeSteps: { proposal: "done" },
      routeExplanation: "De Raad werkt aan een tekst.",
      audiences: [
        { title: "Marketeer", text: "De Raad wil dit." },
        { title: "Jurist", text: "De Raad wil dat." },
      ],
      changes: [
        { title: "Onderwerp", positions: [{ label: "council", text: "De Raad schrapt dit." }] },
      ],
    },
    { today: TODAY, terms },
  );
  assert.ok(view.route.explanation.block);
  assert.ok(view.audiences[0].text.block);
  assert.equal(view.audiences[1].text.block, null);
  assert.equal(view.audiences[1].text.text, "De Raad wil dat.");
  assert.ok(view.changes.items[0].positions[0].text.block);
});

test("an article that is not online yet is left out", () => {
  const view = toView(
    {
      slug: { current: "x" },
      articles: [
        { id: "a", datedSlug: "/blog/2025/06/a/", publishedAt: "2025-06-03T08:00:00.000Z" },
        { id: "b", datedSlug: "/blog/2027/01/b/", publishedAt: "2027-01-03T08:00:00.000Z" },
        { id: "c", datedSlug: null, externalUrl: null, publishedAt: null },
        { id: "d", externalUrl: "https://example.com/d", publishedAt: "2024-01-01T00:00:00.000Z" },
        null,
      ],
    },
    { today: TODAY },
  );
  assert.deepEqual(
    view.articles.map(({ id }) => id),
    ["a", "d"],
  );
});

test("a document from the Studio gets the form of a dossier from the build", () => {
  const document = {
    _id: "drafts.dossier-chips-act",
    title: "Chips Act 2.0",
    slug: { current: "chips-act" },
    kind: "proposal",
    status: "proposal",
    updatedOn: "2026-12-30",
    topics: [{ _ref: "category-ai" }, { _ref: "category-gone" }],
    related: [{ _ref: "dossier-cada" }],
    articles: [{ _ref: "post-1" }, { _ref: "post-draft" }],
    body: [{ _type: "block", children: [] }],
  };
  const linked = [
    { _id: "category-ai", title: "AI" },
    { _id: "drafts.dossier-cada", title: "CADA", slug: { current: "cada" }, status: "proposal" },
    {
      _id: "post-1",
      title: "Een artikel",
      slug: { current: "een-artikel" },
      publishedAt: "2025-06-03T08:00:00.000Z",
      readingTimeInMinutes: 7,
    },
    { _id: "post-draft", title: "Nog geen datum", slug: { current: "x" } },
  ];
  const view = toView(fromStudio(document, linked), { today: TODAY });
  assert.equal(view.id, "dossier-chips-act");
  assert.deepEqual(view.topicIds, ["ai"]);
  assert.deepEqual(view.related, [
    {
      id: "dossier-cada",
      path: "/dossiers/cada/",
      title: "CADA",
      status: "Voorstel, nog geen wet",
      summary: undefined,
    },
  ]);
  assert.deepEqual(view.articles, [
    {
      id: "post-1",
      title: "Een artikel",
      externalUrl: undefined,
      datedSlug: "/blog/2025/06/een-artikel/",
      dateString: "3 juni 2025",
      publishedAt: "2025-06-03T08:00:00.000Z",
      readingTimeInMinutes: 7,
    },
  ]);
  assert.deepEqual(view.body, document.body);
});
