# Web

The website of Frank's Blog. It is built with [Astro](https://astro.build) and reads its content
from Sanity. The build writes plain HTML and CSS: a visitor gets no framework, only a few small
scripts (the switch between light and dark, the notes, "Toon alle").

## Commands

Run these in this folder, with Node 24 (see `.nvmrc`).

| Command           | What it does                                                         |
| ----------------- | -------------------------------------------------------------------- |
| `npm install`     | Installs the packages                                                |
| `npm run dev`     | Starts the website at `http://localhost:8001` and follows your edits |
| `npm run build`   | Builds the website into `public`                                     |
| `npm run preview` | Shows the built website at `http://localhost:8001`                   |
| `npm run check`   | Checks the types (`astro check`)                                     |
| `npm test`        | Runs the tests of the dossier and term helpers                       |
| `npm run lint`    | Runs ESLint with the configuration in the root of the repository     |

## Settings

The build reads its settings from the environment. The names start with `GATSBY_` because the
hosts already hold them under these names, from the time the website was built with Gatsby. For
work on your own machine you can put them in `.env.development` (for `npm run dev`) or
`.env.production` (for a build).

| Name                         | What it is                                                      |
| ---------------------------- | --------------------------------------------------------------- |
| `GATSBY_SANITY_PROJECT_ID`   | The Sanity project. Required                                    |
| `GATSBY_SANITY_DATASET`      | The dataset, `production` if not set                            |
| `SANITY_READ_TOKEN`          | Optional. With it, `npm run dev` also shows drafts              |
| `GATSBY_HOME_PAGE`           | The address of the website, `https://franksblog.nl` if not set  |
| `GATSBY_DOMAIN_NAME`         | The domain, for the redirect from `www.`                        |
| `GATSBY_STUDIO_ORIGINS`      | The addresses of the Studio that may show `/voorvertoning/`     |
| `GATSBY_ANALYTICS_URL`       | The script of Personal Analytics                                |
| `GATSBY_GTM_ID`              | Google Tag Manager, with `GATSBY_GTM_ENABLED`,                  |
| and the other `GATSBY_GTM_*` | `GATSBY_TAG_CONTAINER_URL` and `GATSBY_TAG_CONTAINER_FILE_NAME` |

## Where things are

- `src/pages`: one file per kind of page. The address of a page follows from the name of its file.
- `src/layouts/Layout.astro`: what every page shares, such as the head, the header and the footer.
- `src/components`: the parts of a page. The `.astro` files are HTML with a little logic. The
  `.tsx` files are React components that the build turns into HTML. They are React because the
  page `/voorvertoning/` draws a dossier in the browser, inside the Studio. That is the only page
  that loads React.
- `src/lib`: reading from Sanity (`sanity.ts`, with GROQ), the settings (`config.ts`) and the
  helpers for dossiers, terms and topics.
- `src/scripts`: the scripts that run in the browser. `notes.ts` is the element `<fb-notes>` that
  opens and closes the notes.
- `src/styles` and `src/theme`: the CSS and the colors for light and dark.
- `static`: files that go into the website as they are, such as the fonts and the icons.
- `test`: the tests.

## Deployment

Cloudflare Pages builds and serves the live website. Netlify builds a preview of every pull
request. Both run `npm run build` in this folder and publish `public`. The build also writes
`_headers` and `_redirects`, which both hosts read (see `astro.config.mjs`).
