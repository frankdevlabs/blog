import React, { useState } from "react"; // eslint-disable-line no-unused-vars
import PostList from "./post-list";

const LIMIT = 3;

const TopicSection = ({ id, title, nodes }) => {
  const [isOpen, setIsOpen] = useState(false);
  const listId = `${id}-artikelen`;
  return (
    <section id={id} css={{ scrollMarginTop: "2rem" }}>
      <div
        css={{
          borderTop: "4px solid var(--color-secondary)",
          padding: "1.4rem 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "1.6rem",
        }}
      >
        <h3 css={{ fontWeight: "700", fontSize: "2.5rem", letterSpacing: "-0.02em" }}>{title}</h3>
        <span className="meta" css={{ whiteSpace: "nowrap" }}>
          {nodes.length} {nodes.length === 1 ? "artikel" : "artikelen"}
        </span>
      </div>
      <PostList id={listId} nodes={nodes} limit={isOpen ? nodes.length : LIMIT} />
      {nodes.length > LIMIT && (
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={listId}
          onClick={() => setIsOpen(!isOpen)}
          css={{
            fontFamily: "Ubuntu, sans-serif",
            fontWeight: "500",
            fontSize: "1.6rem",
            minHeight: "44px",
            color: "var(--color-accent)",
            textDecoration: "underline",
            textUnderlineOffset: "4px",
          }}
        >
          {isOpen ? "Toon minder" : `Toon alle ${nodes.length}`}
        </button>
      )}
    </section>
  );
};

export default TopicSection;
