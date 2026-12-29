import React from "react"; // eslint-disable-line no-unused-vars
import { DOSSIERS } from "../data/dossiers";
import { AS_OF_LABEL } from "../lib/dossiers";
import DossierLink from "./dossier-link";

const DossierCard = ({ dossier }) => {
  const { title, status, summary, next } = dossier;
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
        <DossierLink
          dossier={dossier}
          css={{
            "&:hover": {
              textDecoration: "underline var(--color-secondary) 3px",
              textUnderlineOffset: "4px",
            },
          }}
        >
          {title}
        </DossierLink>
      </h3>
      <p css={{ fontSize: "1.7rem", lineHeight: "1.55" }}>{summary}</p>
      <p css={{ fontSize: "1.7rem", lineHeight: "1.55", marginTop: "1.2rem" }}>
        <strong css={{ fontFamily: "Ubuntu, sans-serif", fontWeight: "700" }}>{next.date}.</strong>{" "}
        {next.text}
      </p>
      <DossierLink
        dossier={dossier}
        aria-label={dossier.page ? `Lees het dossier ${title}` : `Dossier ${title} op GitHub`}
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
        {dossier.page ? "Lees het dossier" : "Dossier op GitHub"}
      </DossierLink>
    </article>
  );
};

/* The digital legislation on the homepage. */
const DossierList = () => (
  <section id="digitale-wetgeving" css={{ paddingTop: "7.2rem" }}>
    <h2 className="section-title">Digitale wetgeving die ik volg</h2>
    <p css={{ fontSize: "1.7rem", margin: "0.8rem 0 2.8rem" }}>
      Vier Europese dossiers over AI, data, cloud en chips. Stand op {AS_OF_LABEL}.
    </p>
    <div
      css={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))",
        gap: "4rem 5.6rem",
      }}
    >
      {DOSSIERS.map((dossier) => (
        <DossierCard key={dossier.id} dossier={dossier} />
      ))}
    </div>
  </section>
);

export default DossierList;
