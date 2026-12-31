import { format, parseISO } from "date-fns";

/* The path of a post on this website, such as /blog/2023/11/slug/. */
export const getBlogUrl = (publishedAt: string, slug: string | { current: string }) =>
  `/blog/${format(parseISO(publishedAt), "yyyy/MM")}/${typeof slug === "string" ? slug : slug.current}/`;
