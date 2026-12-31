import type { APIRoute } from "astro";
import { homePage } from "../lib/config";

export const GET: APIRoute = () =>
  new Response(
    `User-agent: *\nAllow: /\nSitemap: ${homePage}/sitemap-index.xml\nHost: ${homePage}\n`,
  );
