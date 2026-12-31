# Proof: the website in Astro

This folder is a proof for the move of the website from Gatsby to Astro. It is not the move itself.
The Gatsby code in `web/src` is untouched and still builds with `npm run build:gatsby`.

## What it shows

The homepage, the articles, the about page and the privacy page, built by Astro with the content
from Sanity. Every page exists three times, each with another way of going from one page to the next:

| Address      | Way                                                                               |
| ------------ | --------------------------------------------------------------------------------- |
| `/`          | Every click loads a new page, which was fetched in advance.                       |
| `/zacht/`    | The same, with a short fade by the browser itself, where the browser can do that. |
| `/vloeiend/` | The router of Astro swaps the content without loading a new page.                 |

The bar at the top of each page switches between the three.

## What it proves

- Astro reads the content from Sanity with GROQ. The GraphQL API is not used.
- The hosts need no new settings: the build reads the existing `GATSBY_*` variables, takes fixed
  files from `web/static` and writes the site to `web/public`.
- Dark mode works as on the Gatsby site, with the 0.75 second delay when switching to dark, and
  without a flash of the wrong colors on a new page.
- Styles are plain CSS per component. There is no Emotion and no React on these pages.

## What is left out

Dossiers, the preview page, notes in articles, the RSS feed, the sitemap, the headers and redirects,
analytics and the tag manager. They belong to the later steps of the plan.

## Why its own package

Gatsby and Astro need different versions of the same packages, so they cannot share one
`node_modules`. After the move there is one package again.

## Run it

```bash
cd web/astro
npm ci
GATSBY_SANITY_PROJECT_ID=<id> GATSBY_SANITY_DATASET=production npm run build
```
