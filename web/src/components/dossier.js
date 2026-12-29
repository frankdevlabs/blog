import React from "react"; // eslint-disable-line no-unused-vars
import { Link } from "gatsby";
import DossierRoute, { DossierRouteLegend } from "./dossier-route";
import DossierTimeline from "./dossier-timeline";
import ExternalLink from "./external-link";
import KeyPoints from "./key-points";
import PageBand from "./page-band";
import PostList from "./post-list";
import SidebarSection from "./sidebar-section";
import SocialShare from "./share";

const heading = {
  fontWeight: "700",
  fontSize: "clamp(2.4rem, 2.4vw, 2.9rem)",
  letterSpacing: "-0.02em",
};

const subheading = { fontWeight: "500", fontSize: "2rem", lineHeight: "1.4" };

const Version = ({ label, isLaw, children }) => (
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
    <p css={{ fontSize: "1.7rem", lineHeight: "1.55", marginTop: "0.3rem" }}>{children}</p>
  </div>
);

const Change = ({ title, href, before, after }) => (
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
      <ExternalLink href={href} aria-label={`Wetteksten over ${title}`}>
        Wetteksten
      </ExternalLink>
    </div>
    <div
      css={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
        gap: "1.2rem 3.2rem",
      }}
    >
      <Version {...before} />
      <Version {...after} />
    </div>
  </section>
);

const Dossier = ({ title: name, page, path, articles, asOf, asOfLabel }) => {
  const { title, lead, stage, keyPoints, audiences, changes, timeline, sources } = page;
  return (
    <>
      <PageBand>
        <p className="meta" css={{ fontSize: "1.6rem", marginBottom: "1.6rem" }}>
          <Link
            className="anchor"
            to="/#digitale-wetgeving"
            css={{ fontWeight: "500", "&:link, &:visited": { color: "var(--color-accent)" } }}
          >
            Digitale wetgeving
          </Link>
          {`, stand op ${asOfLabel}`}
        </p>
        <h1 className="page-title" css={{ maxWidth: "920px" }}>
          {title}
        </h1>
        <p className="lead" css={{ marginTop: "2.2rem" }}>
          {lead}
        </p>
      </PageBand>
      <div className="wrap" css={{ paddingTop: "clamp(3.6rem, 4.4vw, 5.6rem)" }}>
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
            <h2 css={heading}>{stage.heading}</h2>
            <DossierRouteLegend />
          </div>
          <DossierRoute steps={stage.steps} title={name} />
          <p css={{ maxWidth: "688px", marginTop: "2rem", textWrap: "pretty" }}>
            {stage.explanation}
          </p>
        </section>
        <div css={{ display: "flex", flexWrap: "wrap", gap: "4.8rem 8rem" }}>
          <article css={{ flex: "999 1 560px", minWidth: "0", maxWidth: "688px" }}>
            <KeyPoints points={keyPoints} />
            <h2 css={heading}>Wat betekent dit voor jou?</h2>
            <div css={{ marginBottom: "4.8rem" }}>
              {audiences.map((audience) => (
                <section key={audience.title} css={{ paddingTop: "1.6rem" }}>
                  <h3 css={subheading}>{audience.title}</h3>
                  <p css={{ marginTop: "0.4rem", textWrap: "pretty" }}>{audience.text}</p>
                </section>
              ))}
            </div>
            <h2 css={heading}>{changes.heading}</h2>
            <p css={{ fontSize: "1.7rem", margin: "0.8rem 0 2rem" }}>
              {changes.intro} De links naar de wetteksten gaan naar mijn dossier op GitHub, in het
              Engels.
            </p>
            {changes.items.map(({ afterLabel, before, after, ...item }) => (
              <Change
                key={item.title}
                {...item}
                before={{ ...changes.before, children: before }}
                after={{
                  ...changes.after,
                  label: afterLabel || changes.after.label,
                  children: after,
                }}
              />
            ))}
            <div css={{ borderTop: "1px solid var(--color-line)", paddingTop: "2.6rem" }}>
              <SocialShare href={process.env.GATSBY_HOME_PAGE + path} title={title}>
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
            <SidebarSection title="Tijdlijn">
              <DossierTimeline events={timeline} asOf={asOf} asOfLabel={asOfLabel} />
            </SidebarSection>
            {articles.length > 0 && (
              <SidebarSection title="Mijn artikelen hierover">
                <PostList nodes={articles} />
              </SidebarSection>
            )}
            <SidebarSection title="Bronnen">
              <ul css={{ listStyle: "none" }}>
                {sources.map((source) => (
                  <li key={source.href} css={{ padding: "0.6rem 0" }}>
                    <ExternalLink href={source.href}>{source.title}</ExternalLink>
                  </li>
                ))}
              </ul>
            </SidebarSection>
          </aside>
        </div>
      </div>
    </>
  );
};

export default Dossier;
