export type PostNode = {
  id?: string;
  title: string;
  externalUrl?: string | null;
  datedSlug: string;
  dateString: string;
  readingTimeInMinutes: number;
};

const getHostname = (url: string) => new URL(url).hostname.replace(/^www\./, "");

const UTM = "utm_source=franksblog.nl&utm_medium=affiliate&utm_campaign=franksblog";

/* The title of a post as a link, with the date, reading time and external website below it. A click
   on a link to another website is counted by the script in the layout. */
const PostLink = ({ node, size = "1.8rem" }: { node: PostNode; size?: string }) => {
  const { title, externalUrl, datedSlug, dateString, readingTimeInMinutes } = node;
  return (
    <>
      {externalUrl ? (
        <a
          className="post-link"
          style={{ fontSize: size }}
          href={`${externalUrl}${externalUrl.includes("?") ? "&" : "?"}${UTM}`}
          target="_blank"
          rel="noopener noreferrer"
          data-external-post={externalUrl}
        >
          {title}
        </a>
      ) : (
        <a className="post-link" style={{ fontSize: size }} href={datedSlug}>
          {title}
        </a>
      )}
      <p className="meta post-link-meta">
        {`${dateString}, ${readingTimeInMinutes} min`}
        {externalUrl && ` op ${getHostname(externalUrl)}`}
      </p>
    </>
  );
};

export default PostLink;
