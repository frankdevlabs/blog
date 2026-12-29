import React from "react"; // eslint-disable-line no-unused-vars

/* The box "In het kort" above an article. The points come from the Sanity field `keyPoints`. */
const KeyPoints = ({ points }) => {
  const filled = (points || []).filter(Boolean);
  if (filled.length === 0) return null;
  return (
    <section
      aria-labelledby="in-het-kort"
      css={{
        background: "var(--color-tint)",
        borderRadius: "4px",
        padding: "clamp(2.2rem, 2.8vw, 3.2rem)",
        marginBottom: "4rem",
      }}
    >
      <h2 id="in-het-kort" css={{ fontWeight: "700", fontSize: "2.2rem", marginBottom: "1.4rem" }}>
        In het kort
      </h2>
      <ol css={{ listStyle: "none", display: "grid", gap: "1.2rem", lineHeight: "1.5" }}>
        {filled.map((point, index) => (
          <li key={point} css={{ display: "flex", gap: "1.2rem" }}>
            <span
              aria-hidden="true"
              css={{
                fontFamily: "Ubuntu, sans-serif",
                fontWeight: "700",
                color: "var(--color-accent)",
              }}
            >
              {index + 1}
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default KeyPoints;
