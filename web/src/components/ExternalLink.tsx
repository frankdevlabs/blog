import type { AnchorHTMLAttributes } from "react";

/* A small gold link to another website, for lists of sources. */
const ExternalLink = ({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => (
  <a className="external-link" target="_blank" rel="noopener noreferrer" {...props}>
    {children}
  </a>
);

export default ExternalLink;
