import React from "react"; // eslint-disable-line no-unused-vars

/* A small gold link to another website, for lists of sources. */
const ExternalLink = ({ children, ...props }) => (
  <a
    css={{
      fontFamily: "Ubuntu, sans-serif",
      fontWeight: "500",
      fontSize: "1.6rem",
      lineHeight: "1.4",
      "&:link, &:visited": { color: "var(--color-accent)" },
      textDecoration: "underline",
      textUnderlineOffset: "4px",
    }}
    target="_blank"
    rel="noopener noreferrer"
    {...props}
  >
    {children}
  </a>
);

export default ExternalLink;
