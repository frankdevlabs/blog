import React from "react"; // eslint-disable-line no-unused-vars
import { Link } from "gatsby";

/**
 * Track custom events using Personal Analytics
 * @param {string} eventName - Name of the event
 * @param {object} metadata - Optional metadata object with event details
 */
const trackEvent = (eventName, metadata = {}) => {
  if (typeof window !== "undefined" && window.trackEvent) {
    window.trackEvent(eventName, metadata);
  }
};

const getHostname = (url) => new URL(url).hostname.replace(/^www\./, "");

/* The title of a post as a link, with the date, reading time and external website below it. */
const PostLink = ({ node, size = "1.8rem" }) => {
  const { title, externalUrl, datedSlug, dateString, readingTimeInMinutes } = node;
  return (
    <>
      {externalUrl ? (
        <a
          className="post-link"
          css={{ fontSize: size }}
          href={`${externalUrl}${
            externalUrl.includes("?") ? "&" : "?"
          }utm_source=franksblog.nl&utm_medium=affiliate&utm_campaign=franksblog`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("external_link_click", {
              destination_url: externalUrl,
              article_title: title,
              utm_tagged: true,
            })
          }
        >
          {title}
        </a>
      ) : (
        <Link className="post-link" css={{ fontSize: size }} to={datedSlug}>
          {title}
        </Link>
      )}
      <p className="meta" css={{ marginTop: "0.3rem" }}>
        {`${dateString}, ${readingTimeInMinutes} min`}
        {externalUrl && ` op ${getHostname(externalUrl)}`}
      </p>
    </>
  );
};

export default PostLink;
