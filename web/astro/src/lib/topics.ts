/*
 * The topics on the homepage, in display order. Copied for the proof from `src/lib/topics.js`,
 * which stays the source until the move.
 */
const TOPICS = [
  {
    id: "ai",
    title: "AI",
    posts: [
      "ai-privacy-datagebruik-volgens-de-ai-act-en-de-avg",
      "het-juridische-slagveld-van-ai-chatbots-privacytoezichthouders-staan-op-scherp",
      "marketing-in-het-tijdperk-van-ai-3-cruciale-richtlijnen-voor-responsible-ai-in-de-marketingsector",
      "europa-bereikt-een-politiek-akkoord-over-de-ai-act-wat-betekent-dit-voor-de-marketingsector",
      "regels-bij-gebruik-van-ai-4-juridische-tips-voor-marketeers",
      "ai-act-foundation-models-en-general-purpose-ai",
    ],
  },
  {
    id: "privacyrecht",
    title: "Privacyrecht",
    posts: [
      "europese-rechter-deelt-belangrijke-lessen-over-amerikaanse-website-integraties",
      "de-zaak-mousse-cnil-is-uitvragen-van-geslacht-echt-nodig",
      "nieuwe-richtlijnen-gerechtvaardigd-belang-van-de-edpb",
      "hof-zet-ap-na-5-jaar-op-zijn-plek-commercieel-belang-van-knltb-kan-wel-gerechtvaardigd-zijn",
      "gegevens-in-de-cloud-volgens-de-privacyregels-hoe-kan-dat-nog-wel",
    ],
  },
  {
    id: "cookies-advertenties",
    title: "Cookies & advertenties",
    posts: [
      "google-verbetert-first-party-datagebruik-in-advertenties-met-confidential-matching",
      "privacykoepel-deelt-richtlijnen-voor-consent-or-pay-model-voor-grote-online-platformen",
      "ip-adressen-en-de-cookiewet-een-analyse-van-de-edpb-opinie",
      "reclamevrije-abonnementen-op-facebook-en-instagram-4-juridische-lessen-voor-paywalls",
      "hof-van-justitie-meta-heeft-ook-geen-gerechtvaardigd-belang-voor-gepersonaliseerde-advertenties",
      "going-cookieless-online-advertenties-met-gehashte-klantgegevens",
      "de-privacy-by-design-cookiebanner-handleiding",
      "cookies-javascript-pixels-en-tags-wat-hebben-ze-gemeen",
    ],
  },
  {
    id: "server-side-tagging",
    title: "Server-side tagging",
    posts: [
      "breng-je-tags-op-locatie-custom-geolocatie-headers-in-sgtm",
      "host-server-side-gtm-volledig-bulletproof-met-logging",
      "host-server-side-gtm-voor-een-paar-euro-per-maand",
      "server-side-tagging-als-oplossing-voor-schrems-ii-ga",
    ],
  },
  { id: "cybersecurity", title: "Cybersecurity", posts: [] as string[] },
];

/* Posts that match no topic still have to show up on the homepage. */
export const OTHER_TOPIC = { id: "overig", title: "Overig", posts: [] as string[] };

type TopicInput = {
  categories?: ({ title?: string } | null)[] | null;
  externalUrl?: string;
  slug: string;
};

const normalize = (title?: string) => (title || "").trim().toLowerCase();

const lastPathSegment = (url: string) => url.split(/[?#]/)[0].split("/").filter(Boolean).pop();

export const getTopic = ({ categories, externalUrl, slug }: TopicInput) => {
  const titles = (categories || []).filter(Boolean).map((category) => normalize(category?.title));
  const key = externalUrl ? lastPathSegment(externalUrl) : slug;
  return (
    TOPICS.find(({ title }) => titles.includes(normalize(title))) ||
    TOPICS.find(({ posts }) => posts.includes(key || "")) ||
    OTHER_TOPIC
  );
};

/* Returns the topics that have posts, each with its own posts in the order they came in. */
export const groupByTopic = <Post extends TopicInput>(nodes: Post[]) =>
  [...TOPICS, OTHER_TOPIC]
    .map(({ id, title }) => ({ id, title, nodes: nodes.filter((n) => getTopic(n).id === id) }))
    .filter((topic) => topic.nodes.length > 0);
