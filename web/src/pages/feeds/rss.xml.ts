import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { homePage } from "../../lib/config";
import { getOwnPosts, getSiteSettings } from "../../lib/sanity";
import { toPlainText } from "../../lib/text";

/* The RSS feed, at /feeds/rss.xml: the posts that have their own page on this website. */
export const GET: APIRoute = async () => {
  const site = await getSiteSettings();
  return rss({
    title: "Frank's RSS Feed",
    description: site.description,
    site: homePage,
    items: (await getOwnPosts()).map((post) => ({
      title: post.title,
      description: toPlainText(post.excerpt),
      pubDate: new Date(post.publishedAt),
      link: homePage + post.datedSlug,
      customData: `<guid isPermaLink="false">${post.slug}</guid>`,
    })),
  });
};
