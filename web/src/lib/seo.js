/**
 * What a search engine or an AI assistant reads about a page besides its text: who wrote it, when
 * it was published and when its content last changed.
 *
 * A page says this in two places. The head holds structured data (JSON-LD, with the words of
 * schema.org) and a few meta tags. The sitemap repeats the date of the last change, and reads it
 * from the built page, so the two cannot differ.
 *
 * A date of change is only worth something when it is true. So it never comes from the time that
 * the CMS last saved a document: a move of all posts to another field sets that time too. A post
 * has its own field for it, which the writer fills in after a real revision, and a dossier has the
 * day on which its content was last checked.
 *
 * This file is plain JavaScript, so that the tests and the build settings can read it without a
 * build.
 */

const AUTHOR = {
  name: "Frank de Vries",
  jobTitle: "Jurist",
  path: "/about/",
  /* The same person on other websites. */
  profiles: ["https://www.linkedin.com/in/devriesfr/", "https://github.com/frankdevlabs"],
};

const SITE_NAME = "Frank’s Blog";
const LANGUAGE = "nl";
const CONTEXT = "https://schema.org";

/* The day of a date or a time from the CMS, as "yyyy-mm-dd". */
const toDay = (date) => (date ? String(date).slice(0, 10) : undefined);

/* The newest of a list of dates. Dates that are missing do not count. */
const getNewest = (dates) => dates.filter(Boolean).sort().at(-1);

/**
 * The day on which the content of a post last changed: the day of its revision, and without a
 * revision the day it was published. A revision dated before the publication is a mistake in the
 * CMS and does not count.
 *
 * @param {{ publishedAt?: string, updatedAt?: string | null }} post
 */
const getPostModified = ({ publishedAt, updatedAt }) => {
  const published = toDay(publishedAt);
  const updated = toDay(updatedAt);
  return updated && published && updated > published ? updated : published;
};

/* Whether a post was revised after the day it was published. */
const isRevised = (post) => getPostModified(post) !== toDay(post.publishedAt);

/* The author, under one id on every page, so that a reader of the data sees one person. */
const getPerson = (homePage) => ({
  "@type": "Person",
  "@id": `${homePage}${AUTHOR.path}#frank-de-vries`,
  name: AUTHOR.name,
  jobTitle: AUTHOR.jobTitle,
  url: homePage + AUTHOR.path,
  sameAs: AUTHOR.profiles,
});

/* Leaves out what has no value, so that the data never holds an empty field. */
const compact = (data) =>
  Object.fromEntries(
    Object.entries(data).filter(([, value]) => value !== undefined && value !== ""),
  );

/**
 * The data of the homepage: the website and who publishes it.
 *
 * @param {{ homePage: string, description?: string }} site
 */
const getWebsiteSchema = ({ homePage, description }) =>
  compact({
    "@context": CONTEXT,
    "@type": "WebSite",
    "@id": `${homePage}/#website`,
    url: `${homePage}/`,
    name: SITE_NAME,
    alternateName: "franksblog.nl",
    description,
    inLanguage: LANGUAGE,
    publisher: getPerson(homePage),
  });

/**
 * The data of a post ("BlogPosting") or a dossier ("Article"). A change cannot be older than the
 * publication: a day without a time counts as its first minute, so a post published at ten would
 * seem changed before it existed. Then the date of publication stands for both.
 *
 * @param {{ homePage: string, type?: string, path: string, title: string, description?: string,
 *   published?: string, modified?: string, image?: string }} page
 */
const getArticleSchema = ({
  homePage,
  type = "BlogPosting",
  path,
  title,
  description,
  published,
  modified,
  image,
}) => {
  const changed = modified && (!published || modified >= published) ? modified : published;
  return compact({
    "@context": CONTEXT,
    "@type": type,
    headline: title,
    description,
    url: homePage + path,
    mainEntityOfPage: homePage + path,
    inLanguage: LANGUAGE,
    datePublished: published,
    dateModified: changed,
    image,
    author: getPerson(homePage),
    publisher: getPerson(homePage),
  });
};

/**
 * The data of the page about the author.
 *
 * @param {{ homePage: string, description?: string }} page
 */
const getProfileSchema = ({ homePage, description }) =>
  compact({
    "@context": CONTEXT,
    "@type": "ProfilePage",
    url: homePage + AUTHOR.path,
    inLanguage: LANGUAGE,
    mainEntity: compact({ ...getPerson(homePage), description }),
  });

/*
 * The text of a JSON-LD script. A title from the CMS may hold "</script>", which would end the
 * script early, so "<" is written as its code.
 */
const toJsonLd = (schema) => JSON.stringify(schema).replace(/</g, "\\u003c");

/* The name of the meta tag in which a page says when its content last changed. */
const MODIFIED_PROPERTY = "og:updated_time";

/**
 * The date of the last change that a built page states in its head, or nothing when it states
 * none. The sitemap takes its dates from here.
 *
 * @param {string} html
 */
const readModified = (html) => {
  const tag = html.match(new RegExp(`<meta[^>]*property="${MODIFIED_PROPERTY}"[^>]*>`));
  const date = tag?.[0].match(/content="(\d{4}-\d{2}-\d{2}[^"]*)"/);
  return date?.[1];
};

export {
  AUTHOR,
  MODIFIED_PROPERTY,
  SITE_NAME,
  getArticleSchema,
  getNewest,
  getPerson,
  getPostModified,
  getProfileSchema,
  getWebsiteSchema,
  isRevised,
  readModified,
  toDay,
  toJsonLd,
};
