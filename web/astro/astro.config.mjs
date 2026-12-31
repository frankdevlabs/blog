import { defineConfig } from "astro/config";

/*
 * Proof of the move from Gatsby to Astro. It has its own packages, because Gatsby and Astro need
 * different versions of the same ones. The Gatsby code one folder up stays as it is. The fixed files
 * and the built site use the folders the hosts already know: `web/static` and `web/public`.
 */
export default defineConfig({
  site: (process.env.GATSBY_HOME_PAGE || "https://franksblog.nl").replace(/\/$/, ""),
  publicDir: "../static",
  outDir: "../public",
  trailingSlash: "always",
  /* Fetches a linked page as soon as its link is on screen, so that it opens without waiting. */
  prefetch: { prefetchAll: true, defaultStrategy: "viewport" },
  devToolbar: { enabled: false },
  /* The theme colors, the logo and the portrait are still read from the Gatsby code. */
  vite: { server: { fs: { allow: [".."] } } },
});
