import { createClient } from "@sanity/client";
import { format, isFuture, parseISO } from "date-fns";
import { nl } from "date-fns/locale";
import { sanity } from "./config";
import type { DossierView } from "../components/Dossier";
import { toPlainText, type Block } from "./text";
import { getBlogUrl } from "./urls";
import { getToday, toCard, toLink, toView } from "./dossiers.js";
import { getPostModified, isRevised } from "./seo.js";
import { markTermsInBlocks } from "./terms.js";
import { OTHER_TOPIC, getTopic, getTopicIds } from "./topics.js";

if (!sanity.projectId) {
  throw new Error("GATSBY_SANITY_PROJECT_ID is not set, so the build cannot read from Sanity.");
}

const client = createClient({
  projectId: sanity.projectId,
  dataset: sanity.dataset,
  token: sanity.token,
  apiVersion: "2024-01-01",
  useCdn: false,
  /* On your own machine, with a read token, the drafts are shown as well. */
  perspective: import.meta.env.DEV && sanity.token ? "drafts" : "published",
});

/* The date of this build. The pages with dossiers use it to tell what is over and what is next. */
export const TODAY: string = getToday();

export type Post = {
  id: string;
  title: string;
  publishedAt: string;
  /* The day of the last real revision, which the writer fills in. */
  updatedAt?: string | null;
  slug: string;
  externalUrl?: string;
  categories?: ({ title?: string } | null)[] | null;
  keyPoints?: string[] | null;
  excerpt?: Block[] | null;
  intro?: Block[] | null;
  body?: Block[] | null;
  mainImage?: { alt?: string; asset?: { url: string } | null } | null;
  /* The path of the post on this website, such as /blog/2023/11/slug/. */
  datedSlug: string;
  /* The date as it is shown, such as 29 november 2023. */
  dateString: string;
  /* The day on which the content last changed, as "yyyy-mm-dd". */
  modified: string;
  /* That day as it is shown, and only for a post that was revised after it was published. */
  updatedString?: string;
  readingTimeInMinutes: number;
};

/* Fills in the post or author that a link inside a text points to, and the file of an image. */
const TEXT = `{
  ...,
  _type == "mainImage" => {
    ...,
    "asset": asset->{ _id, url, metadata { dimensions, palette { dominant { background } } } }
  },
  markDefs[]{
    ...,
    _type == "internalLink" => { "reference": reference->{ _type, slug, publishedAt } }
  }
}`;

const POSTS = `*[_type == "post" && defined(slug.current) && defined(publishedAt)]
  | order(publishedAt desc) {
    "id": _id,
    title,
    publishedAt,
    updatedAt,
    "slug": slug.current,
    externalUrl,
    keyPoints,
    categories[]->{ title },
    excerpt[]${TEXT},
    intro[]${TEXT},
    body[]${TEXT},
    mainImage { alt, "asset": asset->{ url } }
  }`;

const SITE = `*[_id == "siteSettings"][0]{
  title, description, keywords, "author": author->{ name, twitter }
}`;

const AUTHOR = `*[_type == "author" && name == "Frank de Vries"][0]{ name, bio[]${TEXT} }`;

const PRIVACY = `*[_type == "page" && slug.current == "privacy"][0]{
  title, "slug": slug.current, excerpt[]${TEXT}, body[]${TEXT}
}`;

/* The reading time of a text: 200 words a minute, rounded up. */
const getReadingTime = (blocks?: Block[] | null) => {
  const text = toPlainText(blocks, " ").replace(/\s\s+/g, " ");
  return Math.ceil(text.split(/\s/g).length / 200);
};

/* A date as it is shown, such as 29 november 2023. */
const writeDay = (date: string) => format(parseISO(date), "d MMMM yyyy", { locale: nl });

/* Each query runs once in a build, however many pages ask for it. */
const once = <Result>(load: () => Promise<Result>) => {
  let result: Promise<Result> | undefined;
  return () => (result ??= load());
};

/* All published posts that are not dated in the future, newest first. */
export const getPosts = once(async () => {
  const posts =
    await client.fetch<
      Omit<
        Post,
        "datedSlug" | "dateString" | "modified" | "updatedString" | "readingTimeInMinutes"
      >[]
    >(POSTS);
  return posts
    .filter(({ publishedAt }) => !isFuture(parseISO(publishedAt)))
    .map((post): Post => ({
      ...post,
      datedSlug: getBlogUrl(post.publishedAt, post.slug),
      dateString: writeDay(post.publishedAt),
      modified: getPostModified(post) as string,
      updatedString: isRevised(post) ? writeDay(getPostModified(post) as string) : undefined,
      readingTimeInMinutes: getReadingTime(post.body),
    }));
});

/* The posts that have their own page here. The others link to another website. */
export const getOwnPosts = async () => (await getPosts()).filter(({ externalUrl }) => !externalUrl);

const MAX_RELATED_POSTS = 4;

/* A post with its topic, the newest other posts on that topic and the dossiers on that topic. */
export const getPostPage = async (slug: string) => {
  const posts = await getPosts();
  const dossiers = await getDossiers();
  const post = posts.find((candidate) => candidate.slug === slug && !candidate.externalUrl);
  if (!post) throw new Error(`There is no post with the slug "${slug}".`);
  const topic = getTopic(post);
  const related = posts
    .filter((other) => other.id !== post.id && getTopic(other).id === topic.id)
    .slice(0, MAX_RELATED_POSTS);
  return {
    post,
    /* The text of the post, with the explanation of each term from the CMS at its first place. */
    body: markTermsInBlocks(post.body, await getTerms()),
    related,
    dossiers: dossiers.filter(({ topics }) => getTopicIds(topics).includes(topic.id)).map(toLink),
    topic: topic.id === OTHER_TOPIC.id ? null : { id: topic.id, title: topic.title },
  };
};

/* What the build reads of a dossier. `toCard`, `toLink` and `toView` in dossiers.js turn it into
   what the pages show. */
export type Dossier = {
  id: string;
  title: string;
  slug: { current: string };
  kind: string;
  /* The day on which the content was last checked, as "yyyy-mm-dd". */
  updatedOn?: string;
  _createdAt?: string;
  showOnHomepage?: boolean;
  topics?: ({ title?: string } | null)[] | null;
  articles?: Post[];
  [field: string]: unknown;
};

const DOSSIERS = `*[_type == "dossier" && defined(slug.current)] | order(order asc) {
    ...,
    "id": _id,
    topics[]->{ title },
    body[]${TEXT},
    "articleIds": articles[]._ref,
    related[]->{ "id": _id, title, slug, status, summary }
  }`;

/* All published dossiers, in the order of the Studio. The articles of a dossier are the posts as
   the rest of the website shows them. */
export const getDossiers = once(async () => {
  const dossiers = await client.fetch<(Dossier & { articleIds?: string[] | null })[]>(DOSSIERS);
  const posts = await getPosts();
  return dossiers.map(({ articleIds, ...dossier }): Dossier => ({
    ...dossier,
    articles: (articleIds || [])
      .map((id) => posts.find((post) => post.id === id))
      .filter((post) => post !== undefined),
  }));
});

export type Term = { _id: string; title: string; variants?: string[]; explanation?: string };

/* The terms that a dossier page and a post explain where they are used. */
export const getTerms = once(() =>
  client.fetch<Term[]>(`*[_type == "term"]{ _id, title, variants, explanation }`),
);

/* The cards of dossiers: all of them, or only those that the Studio marks for the homepage. */
export const getDossierCards = async ({ onHomepage = false } = {}) =>
  (await getDossiers())
    .filter(({ showOnHomepage }) => !onHomepage || showOnHomepage === true)
    .map((dossier) => toCard(dossier, TODAY));

/* What the page of a dossier shows. */
export const getDossierView = async (dossier: Dossier) =>
  toView(dossier, { today: TODAY, terms: await getTerms() }) as DossierView;

export type SiteSettings = {
  title: string;
  description: string;
  keywords: string[];
  author?: { name?: string; twitter?: string } | null;
};

export const getSiteSettings = once(async () => {
  const site = await client.fetch<SiteSettings | null>(SITE);
  if (!site) throw new Error('Missing "Site settings". Add them in the Studio.');
  return site;
});

export const getAuthor = once(() => client.fetch<{ name: string; bio?: Block[] | null }>(AUTHOR));

export const getPrivacyPage = once(() =>
  client.fetch<{ title: string; slug: string; excerpt?: Block[] | null; body?: Block[] | null }>(
    PRIVACY,
  ),
);
