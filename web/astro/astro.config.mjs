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
  /*
   * No `prefetch` here: that would add Astro's script to every page. The layout gives the browser a
   * list of speculation rules instead, so the browser itself fetches a linked page ahead of the click.
   */
  devToolbar: { enabled: false },
  /* The theme colors, the logo and the portrait are still read from the Gatsby code. */
  vite: { server: { fs: { allow: [".."] } } },
});
