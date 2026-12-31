/* The settings of the build. The names are the ones the hosts already have for the Gatsby build. */
const env = process.env;

export const sanity = {
  projectId: env.GATSBY_SANITY_PROJECT_ID,
  dataset: env.GATSBY_SANITY_DATASET || "production",
  token: env.SANITY_READ_TOKEN || undefined,
};

/* The address of the live website, without a slash at the end. */
export const homePage = (env.GATSBY_HOME_PAGE || "https://franksblog.nl").replace(/\/$/, "");
