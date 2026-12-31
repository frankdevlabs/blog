/*
 * The settings of the build. The hosts already hold them under these names, from the time the
 * website was built with Gatsby, so the names stay as they are. They are read while the website is
 * built: nothing here reaches the browser unless a page passes it on.
 */
const env = process.env;

const withoutSlash = (url: string) => url.replace(/\/$/, "");

export const sanity = {
  projectId: env.GATSBY_SANITY_PROJECT_ID,
  dataset: env.GATSBY_SANITY_DATASET || "production",
  token: env.SANITY_READ_TOKEN,
};

/* The address of the website, without a slash at the end. */
export const homePage = withoutSlash(env.GATSBY_HOME_PAGE || "https://franksblog.nl");

/* The domain without "www.", for the redirect from www to the bare domain. */
export const domainName = env.GATSBY_DOMAIN_NAME || "";

/*
 * The addresses of the Studio. Only these may show the page /voorvertoning/ in a frame and send a
 * draft to it. Set GATSBY_STUDIO_ORIGINS, separated by commas, to use other addresses, for example
 * http://localhost:3333 for a Studio on your own machine.
 */
export const studioOrigins = (env.GATSBY_STUDIO_ORIGINS || "https://adfs.franksblog.nl")
  .split(",")
  .map((origin) => withoutSlash(origin.trim()))
  .filter(Boolean);

/* The script of Personal Analytics. */
export const analyticsUrl =
  env.GATSBY_ANALYTICS_URL || "https://analytics.franksblog.nl/fb-a7k2.js";

/* Google Tag Manager is loaded when it has an id and is not switched off. */
export const gtm = {
  id: env.GATSBY_GTM_ENABLED !== "false" ? env.GATSBY_GTM_ID || "" : "",
  containerUrl: env.GATSBY_TAG_CONTAINER_URL || "",
  fileName: env.GATSBY_TAG_CONTAINER_FILE_NAME || "gtm.js",
  /* A connection to the container is opened early only when GTM is switched on explicitly. */
  preconnect: env.GATSBY_GTM_ENABLED === "true",
};
