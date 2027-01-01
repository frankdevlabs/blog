import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import { readModified } from "./src/lib/seo.js";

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
 * The file `_headers`, which Cloudflare Pages reads: it sends these headers with the pages.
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
      await writeFile(fileURLToPath(new URL("_headers", dir)), `${headers.join("\n")}\n`);
    },
  },
};

/*
 * The date of the last change of a page, for the sitemap. It is read from the built page, which
 * states it in its head when it knows one (see src/lib/seo.js). A page without such a date gets no
 * date in the sitemap either: a search engine trusts these dates only while they are true.
 */
const OUT_DIR = new URL("./public/", import.meta.url);

const withLastModified = async (item) => {
  const path = decodeURIComponent(new URL(item.url).pathname).replace(/^\//, "");
  try {
    const lastmod = readModified(await readFile(new URL(`${path}index.html`, OUT_DIR), "utf8"));
    return lastmod ? { ...item, lastmod } : item;
  } catch {
    return item;
  }
};

/*
 * Cloudflare Pages was set up for Gatsby and stays as it is: it builds in `web` and publishes
 * `web/public`. So the built website goes to `public`, and the fixed files (fonts, icons) are in
 * `static`. The settings come from the environment under their Gatsby names, see src/lib/config.ts.
 */
export default defineConfig({
  site: homePage,
  publicDir: "./static",
  outDir: fileURLToPath(OUT_DIR),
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
      serialize: withLastModified,
    }),
    hostFiles,
  ],
});
