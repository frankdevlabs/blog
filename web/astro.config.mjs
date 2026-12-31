import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

/*
 * The settings may also stand in a file `.env.development` (for `npm run dev`) or `.env.production`
 * (for a build), as they did with Gatsby. What the environment itself sets comes first.
 */
const mode = process.argv.includes("dev") ? "development" : "production";
for (const [name, value] of Object.entries(loadEnv(mode, process.cwd(), ""))) {
  process.env[name] ??= value;
}

const env = process.env;
const homePage = (env.GATSBY_HOME_PAGE || "https://franksblog.nl").replace(/\/$/, "");
const studioOrigins = (env.GATSBY_STUDIO_ORIGINS || "https://adfs.franksblog.nl")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

/*
 * The files `_headers` and `_redirects`, which Netlify and Cloudflare Pages both read.
 *
 * Every page refuses to be shown in a frame. The page that shows drafts inside the Studio is the
 * exception, and only for the Studio: a browser that gets frame-ancestors follows it and ignores
 * x-frame-options. The files in /_astro/ have a name that changes with their content, so a browser
 * may keep them.
 */
const hostFiles = {
  name: "host-files",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const headers = [
        "/*",
        "  cache-control: public, max-age=0, must-revalidate",
        "  x-xss-protection: 1; mode=block",
        "  x-content-type-options: nosniff",
        "  referrer-policy: same-origin",
        "  x-frame-options: DENY",
        "/_astro/*",
        "  cache-control: public, max-age=31536000, immutable",
        "/voorvertoning/",
        `  content-security-policy: frame-ancestors 'self' ${studioOrigins.join(" ")}`.trimEnd(),
      ];
      const domain = env.GATSBY_DOMAIN_NAME;
      const redirects = domain ? [`http://www.${domain}/*  https://${domain}/:splat  301!`] : [];
      await writeFile(fileURLToPath(new URL("_headers", dir)), `${headers.join("\n")}\n`);
      await writeFile(fileURLToPath(new URL("_redirects", dir)), `${redirects.join("\n")}\n`);
    },
  },
};

/*
 * The hosts were set up for Gatsby and stay as they are: they build in `web` and publish
 * `web/public`. So the built website goes to `public`, and the fixed files (fonts, icons) are in
 * `static`. The settings come from the environment under their Gatsby names, see src/lib/config.ts.
 */
export default defineConfig({
  site: homePage,
  publicDir: "./static",
  outDir: "./public",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  /* The styles are small (4 kB compressed), so they go into the page itself. A separate file would
     hold up the first view of a page until it has arrived. */
  build: { inlineStylesheets: "always" },
  integrations: [
    react(),
    /* The page that shows drafts inside the Studio holds no content of its own. */
    sitemap({
      filter: (page) => !page.includes("/voorvertoning/"),
      changefreq: "daily",
      priority: 0.7,
    }),
    hostFiles,
  ],
});
