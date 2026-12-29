import React from "react"; // eslint-disable-line no-unused-vars
import { Link } from "gatsby";
import RSSFeedIcon from "./icons/rss-feed.svg";

const Footer = () => (
  <footer className="wrap">
    <div
      className="meta"
      css={{
        borderTop: "1px solid var(--color-line)",
        padding: "2.6rem 0 3.4rem",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: "1rem 2.8rem",
      }}
    >
      <span>© Frank de Vries. Alle rechten voorbehouden</span>
      <span css={{ display: "flex", gap: "2.4rem" }}>
        <Link className="anchor" to="/privacy/">
          Privacy
        </Link>
        <a
          className="anchor"
          href="/feeds/rss.xml"
          css={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
        >
          <RSSFeedIcon aria-hidden="true" />
          RSS-feed
        </a>
      </span>
    </div>
  </footer>
);

export default Footer;
