const REPOSITORY = "https://github.com/frankdevlabs/ai-omnibus-2025-0359";
const PROVISIONS = `${REPOSITORY}/blob/main/docs/provisions`;

/* See digitale-omnibus.js for what the fields mean. */
module.exports = {
  title: "AI-omnibus: wat is er veranderd aan de AI Act?",
  description:
    "De AI-omnibus in gewone taal: wat er is veranderd aan de AI Act, welke regels al gelden, welke later volgen en wat dat voor jou betekent.",
  lead: "Met de AI-omnibus heeft de EU de AI Act op veel punten versoepeld en een verbod op uitkleedapps toegevoegd. Ik volg hoe de regels in de praktijk worden uitgewerkt.",
  stage: {
    heading: "De wet is van kracht, een deel geldt later",
    steps: ["done", "done", "done", "done", "done", "busy"],
    explanation:
      "Het gekozen Europees Parlement en de Raad, met ministers uit alle lidstaten, hebben deze wet samen vastgesteld. De wet is sinds 27 juli 2026 van kracht en werkt direct in Nederland. Voor een deel van de regels geldt een latere datum. De Europese Commissie legt in richtlijnen uit hoe je ze toepast.",
  },
  keyPoints: [
    "Je hebt meer tijd voor hoogrisico-AI. Die regels gelden vanaf 2 december 2027, en voor AI in producten vanaf 2 augustus 2028.",
    "AI die zonder toestemming realistische naaktbeelden van iemand maakt, is sinds 2 december 2026 verboden.",
    "Nederland heeft nog geen toezichthouder aangewezen. De regels gelden wel.",
  ],
  audiences: [
    {
      title: "Marketeer",
      text: "Een chatbot moet laten weten dat hij AI is, tenzij dat al duidelijk is. Maak je met AI een deepfake in beeld, audio of video, dan vermeld je dat. Deze regels gelden sinds 2 augustus 2026 en zijn niet uitgesteld.",
    },
    {
      title: "Privacyjurist",
      text: "Om vooroordelen in AI op te sporen mag je in meer gevallen bijzondere persoonsgegevens verwerken (artikel 4 bis). De eis dat het strikt noodzakelijk is, blijft. Bij de grondrechtentoets voor hoogrisico-AI mag je naar je DPIA verwijzen.",
    },
    {
      title: "Technisch marketeer",
      text: "Bied je een systeem aan dat tekst, beeld, audio of video maakt, dan moet de output machineleesbaar gemarkeerd zijn. Dat geldt sinds 2 december 2026 ook voor systemen die er vóór 2 augustus 2026 al waren.",
    },
  ],
  changes: {
    heading: "Wat is er veranderd?",
    intro:
      "Je leest per onderwerp eerst wat er in de oude AI Act stond en dan wat de wet nu zegt. Bij hoogrisico-AI staat wat er straks geldt.",
    before: { label: "Zo was het", isLaw: false },
    after: { label: "Dit geldt nu", isLaw: true },
    items: [
      {
        title: "Hoogrisico-AI",
        href: `${PROVISIONS}/high-risk-classification-and-dates.md`,
        afterLabel: "Dit geldt later",
        before:
          "De regels zouden gelden vanaf 2 augustus 2026, en voor AI in producten vanaf 2 augustus 2027.",
        after:
          "De regels gelden vanaf 2 december 2027, bijvoorbeeld voor AI bij werving of kredietbeoordeling. AI in producten volgt op 2 augustus 2028.",
      },
      {
        title: "AI-geletterdheid",
        href: `${PROVISIONS}/ai-literacy-art4.md`,
        before: "Je moest naar beste vermogen zorgen dat je team genoeg van AI weet.",
        after:
          "Je neemt maatregelen om de kennis van je team te helpen groeien. Een bepaald niveau hoef je niet te garanderen.",
      },
      {
        title: "Uitkleedapps",
        href: `${PROVISIONS}/prohibitions-art5-nudifiers-csam.md`,
        before:
          "De AI Act had hier geen regel voor. Andere wetten, zoals het strafrecht en de AVG, golden wel.",
        after:
          "Verboden voor aanbieders en voor organisaties die ze gebruiken. De boete kan oplopen tot 35 miljoen euro of 7% van de wereldwijde omzet.",
      },
      {
        title: "AI-output markeren",
        href: `${PROVISIONS}/transparency-art50-watermarking.md`,
        before: "De plicht zou voor alle systemen ingaan op 2 augustus 2026.",
        after:
          "De plicht geldt voor alle systemen. Systemen die er al waren, kregen tot 2 december 2026 de tijd.",
      },
      {
        title: "Gevoelige gegevens tegen vooroordelen",
        href: `${PROVISIONS}/bias-data-art4a.md`,
        before:
          "Alleen aanbieders van hoogrisico-AI mochten hiervoor bijzondere persoonsgegevens verwerken.",
        after:
          "Ook andere aanbieders en organisaties die AI gebruiken mogen dat, onder strenge voorwaarden.",
      },
    ],
  },
  timeline: [
    {
      date: "2025-11-19",
      label: "19 november 2025",
      text: "De Commissie presenteert het voorstel.",
    },
    {
      date: "2026-05-07",
      label: "7 mei 2026",
      text: "De Raad en het Parlement worden het eens over de tekst.",
    },
    { date: "2026-07-27", label: "27 juli 2026", text: "De wet treedt in werking." },
    {
      date: "2026-12-02",
      label: "2 december 2026",
      text: "Het verbod op uitkleedapps gaat gelden.",
    },
    {
      date: "2027-01-08",
      label: "8 januari 2027",
      text: "Laatste dag om te reageren op de conceptrichtlijnen over dat verbod.",
    },
    {
      date: "2027-06-30",
      label: "Tweede kwartaal 2027",
      text: "Het kabinet wil het Nederlandse wetsvoorstel over toezicht naar de Tweede Kamer sturen.",
    },
    {
      date: "2027-12-02",
      label: "2 december 2027",
      text: "De regels voor hoogrisico-AI gaan gelden.",
    },
    {
      date: "2028-08-02",
      label: "2 augustus 2028",
      text: "De regels voor hoogrisico-AI in producten gaan gelden.",
    },
  ],
  articles: [
    "ai-and-privacy-datagebruik-volgens-de-ai-act-en-de-avg",
    "marketing-in-het-tijdperk-van-ai-3-cruciale-richtlijnen-voor-responsible-ai-in-de",
    "regels-bij-gebruik-van-ai-4-juridische-tips-voor-marketeers",
  ],
  sources: [
    {
      title: "De wet, Verordening (EU) 2026/1744",
      href: "http://data.europa.eu/eli/reg/2026/1744/oj",
    },
    {
      title: "Conceptrichtlijnen over het verbod op uitkleedapps",
      href: "https://digital-strategy.ec.europa.eu/en/consultations/consultation-draft-guidelines-prohibited-practices-ai-systems-generating-non-consensual-intimate",
    },
    {
      title: "Toezicht in Nederland",
      href: `${REPOSITORY}/blob/main/docs/netherlands.md`,
    },
    { title: "Het hele dossier op GitHub", href: REPOSITORY },
  ],
};
