const REPOSITORY = "https://github.com/frankdevlabs/digital-omnibus-2025-0360";
const PROVISIONS = `${REPOSITORY}/blob/main/docs/provisions`;

module.exports = {
  title: "Digitale omnibus: wat verandert er aan de AVG en de cookieregels?",
  description:
    "De digitale omnibus in gewone taal: wat er verandert aan de AVG, de cookieregels en de meldplicht voor datalekken, wat nu nog geldt en wat de volgende stap is.",
  lead: "Met één wet wil de Europese Commissie de AVG, de cookieregels en de meldplicht voor datalekken vereenvoudigen. Ik volg wat ervan overblijft.",
  stage: {
    heading: "Het wachten is op het Parlement",
    /* One entry per step in STEPS (components/dossier-route.js): "done", "busy" or "open". */
    steps: ["done", "done", "busy", "open", "open", "open"],
    explanation:
      "De Raad, met ministers uit alle lidstaten, heeft zijn standpunt klaar. Het gekozen Europees Parlement nog niet. Daarna moeten ze het samen eens worden over één tekst. Pas dan komt er een nieuwe wet.",
  },
  keyPoints: [
    "Er verandert nu nog niets. Dit is een voorstel. De AVG en de cookieregels gelden zoals je ze kent.",
    "De plannen kunnen nog veranderen. De Raad en het Parlement moeten nog onderhandelen over de tekst.",
    "De volgende stap is een stemming in het Parlement, naar verluidt in februari 2027.",
  ],
  audiences: [
    {
      title: "Marketeer",
      text: "Aan je cookiebanner hoef je nu niets te veranderen. De Raad wil dat toestemming de regel blijft. Na een weigering zou je minstens vier maanden niet opnieuw mogen vragen.",
    },
    {
      title: "Privacyjurist",
      text: "De Raad laat de definitie van persoonsgegevens ongemoeid en regelt pseudonieme gegevens in een nieuw artikel 25a. Artikel 22 blijft in de kern gelijk. Het Parlement kan hier nog van afwijken.",
    },
    {
      title: "Technisch marketeer",
      text: "Een toestemmingssignaal vanuit de browser staat niet meer in de tekst van de Raad. Eigen statistieken zouden zonder toestemming mogen, zolang ze anoniem zijn en je ze niet met derden deelt of met hun gegevens combineert.",
    },
  ],
  changes: {
    heading: "Wat verandert er?",
    intro:
      "Je leest per onderwerp eerst de huidige wet en dan wat de Raad wil veranderen. Aan de tekst van de Raad hoef je je nog niet te houden. Die kan in de onderhandelingen met het Parlement nog veranderen.",
    /* The column with the law of today gets the strongest heading. */
    before: { label: "Dit geldt nu", isLaw: true },
    after: { label: "Dit wil de Raad, nog geen wet", isLaw: false },
    items: [
      {
        title: "Cookiebanner",
        href: `${PROVISIONS}/gdpr-art88a-88b-cookies.md`,
        before:
          "Toestemming, tenzij een cookie strikt noodzakelijk is. De wet noemt geen termijn voor opnieuw vragen.",
        after:
          "Toestemming blijft de regel. Weigeren kan met één klik. Daarna mag je minstens vier maanden niet opnieuw vragen.",
      },
      {
        title: "Bereik meten",
        href: `${PROVISIONS}/gdpr-art88a-88b-cookies.md`,
        before:
          "In Nederland mag het zonder toestemming als de gevolgen voor de privacy klein zijn.",
        after:
          "In de hele EU zonder toestemming, voor anonieme en samengevoegde cijfers over je eigen dienst.",
      },
      {
        title: "Datalek melden",
        href: `${PROVISIONS}/gdpr-art33-breach-notification.md`,
        before: "Binnen 72 uur, tenzij een risico onwaarschijnlijk is.",
        after: "Binnen 96 uur waar dat kan, en alleen bij een waarschijnlijk hoog risico.",
      },
      {
        title: "AI en persoonsgegevens",
        href: `${PROVISIONS}/gdpr-art88c-ai-legitimate-interest.md`,
        before: "Geen aparte regel. Een gerechtvaardigd belang kan, na een belangenafweging.",
        after:
          "Een eigen artikel zegt dat een gerechtvaardigd belang kan. De afweging per geval en het recht van bezwaar blijven.",
      },
      {
        title: "Pseudonieme gegevens",
        href: `${PROVISIONS}/gdpr-pseudonymisation-by-design.md`,
        before: "Geen apart artikel. Het hangt ervan af of iemand redelijkerwijs te herkennen is.",
        after: "Geen persoonsgegevens voor een derde die de persoon niet kan herkennen.",
      },
    ],
  },
  /* `date` decides the order and whether the event has passed, `label` is what the reader sees. */
  timeline: [
    {
      date: "2025-11-19",
      label: "19 november 2025",
      text: "De Commissie presenteert het voorstel.",
    },
    {
      date: "2026-02-10",
      label: "10 februari 2026",
      text: "De Europese privacytoezichthouders (EDPB en EDPS) geven een kritisch advies.",
    },
    {
      date: "2026-06-22",
      label: "22 juni 2026",
      text: "De rapporteurs van het Parlement publiceren hun conceptrapport.",
    },
    {
      date: "2026-10-21",
      label: "21 oktober 2026",
      text: "De Raad bepaalt met welk standpunt hij gaat onderhandelen.",
    },
    {
      date: "2027-01-01",
      label: "1 januari 2027",
      text: "Litouwen neemt het voorzitterschap van de Raad over van Ierland.",
    },
    {
      date: "2027-02-28",
      label: "Februari 2027",
      text: "Stemming in de commissies van het Parlement. Gemeld, niet bevestigd.",
    },
    {
      date: "2027-05-31",
      label: "Voorjaar 2027",
      text: "Het Parlement bepaalt naar verwachting zijn positie. Daarna kunnen de onderhandelingen beginnen.",
    },
  ],
  /* Slugs of articles in Sanity. */
  articles: [
    "nieuwe-richtlijnen-gerechtvaardigd-belang-van-de-edpb",
    "privacykoepel-deelt-richtlijnen-voor-consent-or-pay-model-voor-grote-online-platformen",
    "ip-adressen-en-de-cookiewet-een-analyse-van-de-edpb-opinie",
  ],
  sources: [
    {
      title: "Voorstel van de Commissie, COM(2025) 837",
      href: "https://eur-lex.europa.eu/procedure/EN/2025_360",
    },
    {
      title: "Standpunt van de Raad, ST 14756/26",
      href: `${REPOSITORY}/tree/main/extracts/council`,
    },
    {
      title: "Conceptrapport van het Parlement",
      href: `${REPOSITORY}/blob/main/extracts/parliament/CJ72-PR-786818_joint-itre-libe-draft-report.md`,
    },
    { title: "Het hele dossier op GitHub", href: REPOSITORY },
  ],
};
