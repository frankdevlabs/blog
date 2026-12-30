import React from "react"; // eslint-disable-line no-unused-vars
import { graphql, Link } from "gatsby";

/* What a card needs from the CMS. `toCard` in src/lib/dossiers.js turns it into what the card shows. */
export const query = graphql`
  fragment DossierCard on SanityDossier {
    id
    title
    slug {
      current
    }
    kind
    status
    summary
    nextStepText
    updatedOn
    topics {
      title
    }
    timeline {
      _key
      date
      precision
      label
      certainty
      text
      isNext
    }
  }
`;

const text = { fontSize: "1.7rem", lineHeight: "1.55" };

/* A dossier on the homepage and on /dossiers/. */
const DossierCard = ({ dossier }) => {
  const { path, title, status, summary, next, updatedOn } = dossier;
  return (
    <article css={{ borderTop: "4px solid var(--color-secondary)", paddingTop: "1.4rem" }}>
      <p
        css={{
          fontFamily: "Ubuntu, sans-serif",
          fontSize: "1.6rem",
          lineHeight: "1.5",
          color: "var(--color-accent)",
        }}
      >
        {status}
      </p>
      <h3
        css={{
          fontWeight: "700",
          fontSize: "2.5rem",
          letterSpacing: "-0.02em",
          margin: "0.2rem 0 0.8rem",
        }}
      >
        <Link
          to={path}
          css={{
            "&:hover": {
              textDecoration: "underline var(--color-secondary) 3px",
              textUnderlineOffset: "4px",
            },
          }}
        >
          {title}
        </Link>
      </h3>
      <p css={text}>{summary}</p>
      {next && (
        <p css={{ ...text, marginTop: "1.2rem" }}>
          {next.date && (
            <>
              <strong css={{ fontFamily: "Ubuntu, sans-serif", fontWeight: "700" }}>
                {next.date}.
              </strong>{" "}
            </>
          )}
          {next.text}
        </p>
      )}
      <Link
        to={path}
        aria-label={`Lees het dossier ${title}`}
        css={{
          display: "inline-flex",
          alignItems: "center",
          minHeight: "44px",
          fontFamily: "Ubuntu, sans-serif",
          fontWeight: "500",
          fontSize: "1.6rem",
          "&:link, &:visited": { color: "var(--color-accent)" },
          textDecoration: "underline",
          textUnderlineOffset: "4px",
        }}
      >
        Lees het dossier
      </Link>
      {updatedOn && <p className="meta">Bijgewerkt op {updatedOn}</p>}
    </article>
  );
};

/* `auto-fill` keeps a single card as wide as a card in a full row. */
export const DossierCards = ({ dossiers }) => (
  <div
    css={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(min(420px, 100%), 1fr))",
      gap: "4rem 5.6rem",
    }}
  >
    {dossiers.map((dossier) => (
      <DossierCard key={dossier.id} dossier={dossier} />
    ))}
  </div>
);

export default DossierCard;
