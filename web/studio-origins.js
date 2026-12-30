/**
 * The addresses of the Studio.
 *
 * Only these addresses may show the page /voorvertoning/ in a frame and send a draft to it. Set
 * GATSBY_STUDIO_ORIGINS, separated by commas, to use other addresses, for example
 * http://localhost:3333 for a Studio on your own machine.
 *
 * This file is CommonJS because gatsby-config.js reads it as well.
 */
const DEFAULT_ORIGINS = "https://adfs.franksblog.nl";

module.exports = (process.env.GATSBY_STUDIO_ORIGINS || DEFAULT_ORIGINS)
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);
