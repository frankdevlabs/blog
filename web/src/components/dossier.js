import React from "react"; // eslint-disable-line no-unused-vars
import { Link } from "gatsby";
import DossierRoute, { DossierRouteLegend } from "./dossier-route";
import DossierText from "./dossier-text";
import DossierLinks from "./dossier-links";
import DossierTimeline from "./dossier-timeline";
import ExternalLink from "./external-link";
import KeyPoints from "./key-points";
import PageBand from "./page-band";
import PortableText from "./portable-text";
import PostList from "./post-list";
import SidebarSection from "./sidebar-section";
import SocialShare from "./share";

const heading = {
  fontWeight: "700",
  fontSize: "clamp(2.4rem, 2.4vw, 2.9rem)",
  letterSpacing: "-0.02em",
};

const subheading = { fontWeight: "500", fontSize: "2rem", lineHeight: "1.4" };

const Version = ({ label, isLaw, text }) => (
  <div>
    <h4
      css={{
        fontWeight: "700",
        fontSize: "1.6rem",
        lineHeight: "1.5",
        color: isLaw ? "inherit" : "var(--color-accent)",
      }}
    >
      {label}
    </h4>
    <DossierText
      value={text}
      css={{ fontSize: "1.7rem", lineHeight: "1.55", marginTop: "0.3rem" }}
    />
  </div>
);

/* One topic under "Wat verandert er". The first text stands on the left: the rule of today, or the
   old rule. The other texts stand on the right, below each other if there are more than one. */
const Change = ({ title, href, positions }) => {
  const [first, ...others] = positions;
  return (
    <section css={{ borderTop: "1px solid var(--color-line)", padding: "2rem 0 2.2rem" }}>
      <div
        css={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "baseline",
          gap: "0 2rem",
          marginBottom: "0.4rem",
        }}
      >
        <h3 css={subheading}>{title}</h3>
        {href && (
          <ExternalLink href={href} aria-label={`Wetteksten over ${title}`}>
            Wetteksten
          </ExternalLink>
        )}
      </div>
      <div
        css={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
          gap: "1.2rem 3.2rem",
        }}
      >
        <Version {...first} />
        {others.length > 0 && (
          <div css={{ display: "grid", gap: "1.6rem", alignContent: "start" }}>
            {others.map(({ key, ...position }) => (
              <Version key={key} {...position} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* The page of a dossier. The props come from `toView` in src/lib/dossiers.js. A part without content
   is left out, so a young dossier can start short. */
const Dossier = ({
  name,
  pageTitle,
  path,
  updatedOn,
  officialId,
  lead,
  route,
  keyPoints,
  audiences,
  changes,
  timeline,
  today,
  body,
  articles,
  related,
  sources,
}) => {
  const hasTimeline = timeline.past.length + timeline.future.length > 0;
  return (
    <>
      <PageBand>
        <p className="meta" css={{ fontSize: "1.6rem", marginBottom: "1.6rem" }}>
          <Link
            className="anchor"
            to="/dossiers/"
            css={{ fontWeight: "500", "&:link, &:visited": { color: "var(--color-accent)" } }}
          >
            Digitale wetgeving
          </Link>
          {updatedOn && `, bijgewerkt op ${updatedOn}`}
        </p>
        <h1 className="page-title" css={{ maxWidth: "920px" }}>
          {pageTitle}
        </h1>
        {lead && (
          <p className="lead" css={{ marginTop: "2.2rem" }}>
            {lead}
          </p>
        )}
      </PageBand>
      <div className="wrap" css={{ paddingTop: "clamp(3.6rem, 4.4vw, 5.6rem)" }}>
        {route && (
          <section css={{ marginBottom: "5.2rem" }}>
            <div
              css={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: "0.8rem 3.2rem",
                marginBottom: "1.8rem",
              }}
            >
              <h2 css={heading}>{route.heading || "Waar staat het?"}</h2>
              <DossierRouteLegend kind={route.kind} />
            </div>
            <DossierRoute route={route} title={name} />
            <DossierText
              value={route.explanation}
              css={{ maxWidth: "688px", marginTop: "2rem", textWrap: "pretty" }}
            />
          </section>
        )}
        <div css={{ display: "flex", flexWrap: "wrap", gap: "4.8rem 8rem" }}>
          <article css={{ flex: "999 1 560px", minWidth: "0", maxWidth: "688px" }}>
            <KeyPoints points={keyPoints} />
            {audiences.length > 0 && (
              <>
                <h2 css={heading}>Wat betekent dit voor jou?</h2>
                <div css={{ marginBottom: "4.8rem" }}>
                  {audiences.map((audience) => (
                    <section key={audience.key} css={{ paddingTop: "1.6rem" }}>
                      <h3 css={subheading}>{audience.title}</h3>
                      <DossierText
                        value={audience.text}
                        css={{ marginTop: "0.4rem", textWrap: "pretty" }}
                      />
                    </section>
                  ))}
                </div>
              </>
            )}
            {changes.items.length > 0 && (
              <>
                <h2 css={heading}>{changes.heading}</h2>
                <DossierText
                  value={changes.intro}
                  css={{ fontSize: "1.7rem", margin: "0.8rem 0 2rem" }}
                />
                {changes.items.map(({ key, ...item }) => (
                  <Change key={key} {...item} />
                ))}
              </>
            )}
            {body && (
              <div className="prose" css={{ marginBottom: "4rem" }}>
                <PortableText blocks={body} />
              </div>
            )}
            <div css={{ borderTop: "1px solid var(--color-line)", paddingTop: "2.6rem" }}>
              <SocialShare href={process.env.GATSBY_HOME_PAGE + path} title={pageTitle}>
                Deel dit dossier via
              </SocialShare>
            </div>
          </article>
          <aside
            css={{
              flex: "1 1 260px",
              minWidth: "0",
              display: "flex",
              flexDirection: "column",
              gap: "4.4rem",
            }}
          >
            {hasTimeline && (
              <SidebarSection title="Tijdlijn">
                <DossierTimeline {...timeline} today={today} />
              </SidebarSection>
            )}
            {articles.length > 0 && (
              <SidebarSection title="Mijn artikelen hierover">
                <PostList nodes={articles} />
              </SidebarSection>
            )}
            {related.length > 0 && (
              <SidebarSection title="Verwante dossiers">
                <DossierLinks dossiers={related} />
              </SidebarSection>
            )}
            {(sources.length > 0 || officialId) && (
              <SidebarSection title="Bronnen">
                <ul css={{ listStyle: "none" }}>
                  {sources.map((source) => (
                    <li key={source._key || source.href} css={{ padding: "0.6rem 0" }}>
                      <ExternalLink href={source.href}>{source.title}</ExternalLink>
                    </li>
                  ))}
                </ul>
                {officialId && (
                  <p className="meta" css={{ marginTop: "1rem" }}>
                    Officieel nummer: {officialId}
                  </p>
                )}
              </SidebarSection>
            )}
          </aside>
        </div>
      </div>
    </>
  );
};

export default Dossier;
