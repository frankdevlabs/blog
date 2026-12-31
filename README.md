# Frank's Blog (my personal blog)

My [personal blog](https://franksblog.nl) is a dynamic, structured content platform powered by Sanity.io.

## Quick Start

To get started with Frank's Blog:

1. **Clone this repository**: Obtain a local copy of the project.
2. **Install Dependencies**: Run `npm install` in the project's root folder.
3. **Start the Application**:
  - Run `npm run dev` to start both the studio and frontend locally.
  - The studio will be available at `http://localhost:3333`.
  - The frontend will be accessible at `http://localhost:8001`.
4. **Local Production Build**: Use `npm run build` for a local production build.

## Real-time Content Preview in Development

To enable this feature:

1. Create a token with read rights at your project’s API settings on manage.sanity.io.
2. Put your token in `web/.env.development` as `SANITY_READ_TOKEN="yourTokenHere"`. The other settings are listed in `web/README.md`.
3. Restart the development server using `ctrl + C` and `npm run dev`.

With the token, the development server also shows drafts. A build never does.

## Deployment

Cloudflare Pages deploys the website (project `blog`) and the Studio (project `admin-blog`). A commit on the `main` branch on GitHub triggers both, and every other branch gets a preview. The deployment settings are in the Cloudflare dashboard.
