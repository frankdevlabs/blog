import { createClient } from "@sanity/client";
import { format, isFuture, parseISO } from "date-fns";
import { nl } from "date-fns/locale";
import { sanity } from "./config";
import { OTHER_TOPIC, getTopic } from "./topics";

if (!sanity.projectId) {
  throw new Error("GATSBY_SANITY_PROJECT_ID is not set, so the build cannot read from Sanity.");
}

const client = createClient({
  projectId: sanity.projectId,
  dataset: sanity.dataset,
  token: sanity.token,
  apiVersion: "2024-01-01",
  useCdn: false,
  perspective: "published",
});

export type Block = { _type: string; _key?: string; [key: string]: unknown };

export type Post = {
  id: string;
  title: string;
  publishedAt: string;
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
  readingTimeInMinutes: number;
};

/* Fills in the post or author that a link inside a text points to, and the file of an image. */
const TEXT = `{
  ...,
  _type == "mainImage" => { ..., "asset": asset->{ _id, url, metadata { dimensions } } },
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

export const toPlainText = (blocks?: Block[] | null, separator = "\n\n") =>
  (blocks || [])
    .map((block) => {
      const children = block.children as { text?: string }[] | undefined;
      if (block._type !== "block" || !children) return "";
      return children.map((child) => child.text).join("");
    })
    .join(separator);

/* The same sum as the Gatsby plugin made: 200 words a minute, rounded up. */
const getReadingTime = (blocks?: Block[] | null) => {
  const text = toPlainText(blocks, " ").replace(/\s\s+/g, " ");
  return Math.ceil(text.split(/\s/g).length / 200);
};

export const getBlogUrl = (publishedAt: string, slug: string) =>
  `/blog/${format(parseISO(publishedAt), "yyyy/MM")}/${slug}/`;

/* Each query runs once in a build, however many pages ask for it. */
const once = <Result>(load: () => Promise<Result>) => {
  let result: Promise<Result> | undefined;
  return () => (result ??= load());
};

/* All published posts that are not dated in the future, newest first. */
export const getPosts = once(async () => {
  const posts =
    await client.fetch<Omit<Post, "datedSlug" | "dateString" | "readingTimeInMinutes">[]>(POSTS);
  return posts
    .filter(({ publishedAt }) => !isFuture(parseISO(publishedAt)))
    .map((post): Post => ({
      ...post,
      datedSlug: getBlogUrl(post.publishedAt, post.slug),
      dateString: format(parseISO(post.publishedAt), "d MMMM yyyy", { locale: nl }),
      readingTimeInMinutes: getReadingTime(post.body),
    }));
});

/* The posts that have their own page here. The others link to another website. */
export const getOwnPosts = async () => (await getPosts()).filter(({ externalUrl }) => !externalUrl);

const MAX_RELATED_POSTS = 4;

/* A post with its topic and the newest other posts on that topic. */
export const getPostPage = async (slug: string) => {
  const posts = await getPosts();
  const post = posts.find((candidate) => candidate.slug === slug && !candidate.externalUrl);
  if (!post) throw new Error(`There is no post with the slug "${slug}".`);
  const topic = getTopic(post);
  const related = posts
    .filter((other) => other.id !== post.id && getTopic(other).id === topic.id)
    .slice(0, MAX_RELATED_POSTS);
  return {
    post,
    related,
    topic: topic.id === OTHER_TOPIC.id ? null : { id: topic.id, title: topic.title },
  };
};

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
