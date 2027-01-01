import DossierLinks, { type DossierLink } from "./DossierLinks";
import DossierRoute, { DossierRouteLegend, type Route } from "./DossierRoute";
import DossierText, { type TextWithTerms } from "./DossierText";
import DossierTimeline, { type Moment } from "./DossierTimeline";
import ExternalLink from "./ExternalLink";
import KeyPoints from "./KeyPoints";
import PortableText from "./PortableText";
import PostList from "./PostList";
import type { PostNode } from "./PostLink";
import Share from "./Share";
import SidebarSection from "./SidebarSection";

type Position = { key: string; label: string; isLaw: boolean; text: TextWithTerms };
type ChangeItem = { key: string; title: string; href?: string | null; positions: Position[] };

/* What `toView` in src/lib/dossiers.js makes of a dossier. */
export type DossierView = {
  name: string;
  pageTitle: string;
  seoDescription?: string;
  path: string;
  updatedOn?: string;
  updatedDate?: string;
  officialId?: string;
  lead?: string;
  route?: (Route & { heading?: string; explanation?: TextWithTerms }) | null;
  keyPoints: string[];
  audiences: { key: string; title: string; text: TextWithTerms }[];
  changes: { heading: string; intro?: TextWithTerms; items: ChangeItem[] };
  timeline: { past: Moment[]; future: Moment[] };
  today: string;
  body?: unknown;
  articles: PostNode[];
  related: DossierLink[];
  sources: { _key?: string; title: string; href: string }[];
};

const Version = ({ label, isLaw, text }: Omit<Position, "key">) => (
  <div>
    <h4 className={isLaw ? "dossier-version" : "dossier-version dossier-version-plan"}>{label}</h4>
    <DossierText value={text} className="dossier-version-text" />
  </div>
);

/* The link of a topic to the texts of the law. Most go to the tracker on GitHub, which is in
   English. The link says so itself, so the page needs no sentence about it. */
const TextsLink = ({ href, title }: { href: string; title: string }) =>
  /^https:\/\/github\.com\//i.test(href) ? (
    <ExternalLink
      href={href}
      hrefLang="en"
      aria-label={`Wetteksten over ${title}, in mijn dossier op GitHub, in het Engels`}
    >
      Wetteksten op GitHub
    </ExternalLink>
  ) : (
    <ExternalLink href={href} aria-label={`Wetteksten over ${title}`}>
      Wetteksten
    </ExternalLink>
  );

/* One topic under "Wat verandert er". The first text stands on the left: the rule of today, or the
   old rule. The other texts stand on the right, below each other if there are more than one. */
const Change = ({ title, href, positions }: Omit<ChangeItem, "key">) => {
  const [first, ...others] = positions;
  return (
    <section className="dossier-change">
      <div className="dossier-change-head">
        <h3 className="dossier-subheading">{title}</h3>
        {href && <TextsLink href={href} title={title} />}
      </div>
      <div className="dossier-versions">
        <Version {...first} />
        {others.length > 0 && (
          <div className="dossier-versions-other">
            {others.map(({ key, ...position }) => (
              <Version key={key} {...position} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

/* The page of a dossier. A part without content is left out, so a young dossier can start short.
   `homePage` is the address of the website, for the links to share the page. */
const Dossier = ({
  name,
  pageTitle,
  path,
  updatedOn,
  updatedDate,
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
  homePage,
}: DossierView & { homePage: string }) => {
  const hasTimeline = timeline.past.length + timeline.future.length > 0;
  return (
    <>
      <div className="band">
        <div className="wrap page-band">
          <p className="meta page-meta">
            <a className="anchor page-meta-link" href="/dossiers/">
              Digitale wetgeving
            </a>
            {updatedOn && (
              <>
                {", bijgewerkt op "}
                <time dateTime={updatedDate}>{updatedOn}</time>
              </>
            )}
          </p>
          <h1 className="page-title band-title">{pageTitle}</h1>
          {lead && <p className="lead band-lead">{lead}</p>}
        </div>
      </div>
      <div className="wrap dossier">
        {route && (
          <section className="dossier-route">
            <div className="dossier-route-head">
              <h2 className="dossier-heading">{route.heading || "Waar staat het?"}</h2>
              <DossierRouteLegend kind={route.kind} />
            </div>
            <DossierRoute route={route} title={name} />
            <DossierText value={route.explanation} className="dossier-route-text" />
          </section>
        )}
        <div className="page-columns">
          <article>
            <KeyPoints points={keyPoints} />
            {audiences.length > 0 && (
              <>
                <h2 className="dossier-heading">Wat betekent dit voor jou?</h2>
                <div className="dossier-audiences">
                  {audiences.map((audience) => (
                    <section key={audience.key}>
                      <h3 className="dossier-subheading">{audience.title}</h3>
                      <DossierText value={audience.text} className="dossier-audience-text" />
                    </section>
                  ))}
                </div>
              </>
            )}
            {changes.items.length > 0 && (
              <>
                <h2 className="dossier-heading">{changes.heading}</h2>
                <DossierText value={changes.intro} className="dossier-changes-intro" />
                {changes.items.map(({ key, ...item }) => (
                  <Change key={key} {...item} />
                ))}
              </>
            )}
            {body ? (
              <div className="prose dossier-body">
                <PortableText value={body as never} />
              </div>
            ) : null}
            <div className="dossier-share">
              <Share href={homePage + path} title={pageTitle}>
                Deel dit dossier via
              </Share>
            </div>
          </article>
          <aside>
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
                <ul className="dossier-sources">
                  {sources.map((source) => (
                    <li key={source._key || source.href}>
                      <ExternalLink href={source.href}>{source.title}</ExternalLink>
                    </li>
                  ))}
                </ul>
                {officialId && (
                  <p className="meta dossier-official-id">Officieel nummer: {officialId}</p>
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
