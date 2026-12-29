import React, { useEffect } from "react"; // eslint-disable-line no-unused-vars
import PortableText from "./portable-text";
import Prism from "prismjs";
import { Link } from "gatsby";
import SocialShare from "./share";
import PageBand from "./page-band";
import Portrait from "./portrait";
import KeyPoints from "./key-points";
import PostList from "./post-list";
import { LEGISLATION } from "../data/legislation";

/* "Cookies & advertenties" becomes "cookies & advertenties" in a sentence, but "AI" stays "AI". */
const inSentence = (title) =>
  title === title.toUpperCase() ? title : title[0].toLowerCase() + title.slice(1);

const SidebarSection = ({ title, children }) => (
  <section css={{ borderTop: "4px solid var(--color-secondary)", paddingTop: "1.4rem" }}>
    <h2 className="sidebar-title" css={{ marginBottom: "1.6rem" }}>
      {title}
    </h2>
    {children}
  </section>
);

const BlogPost = (props) => {
  useEffect(() => {
    // call the highlightAll() function to style our code blocks
    Prism.highlightAll();
  });
  const { title, topic, related, dateString, readingTimeInMinutes } = props;
  const url = process.env.GATSBY_HOME_PAGE + props.datedSlug;
  const legislation = LEGISLATION.filter(({ topics }) => topic && topics.includes(topic.id));
  return (
    <>
      <PageBand>
        <p className="meta" css={{ fontSize: "1.6rem", marginBottom: "1.6rem" }}>
          {topic && (
            <>
              <Link
                className="anchor"
                to={`/#${topic.id}`}
                css={{ fontWeight: "500", "&:link, &:visited": { color: "var(--color-accent)" } }}
              >
                {topic.title}
              </Link>
              {", "}
            </>
          )}
          {`${dateString}, ${readingTimeInMinutes} ${
            readingTimeInMinutes === 1 ? "minuut" : "minuten"
          } lezen`}
        </p>
        <h1 className="page-title" css={{ maxWidth: "920px" }}>
          {title}
        </h1>
        {props._rawIntro && (
          <div className="lead" css={{ marginTop: "2.2rem" }}>
            <PortableText blocks={props._rawIntro} />
          </div>
        )}
      </PageBand>
      <div
        className="wrap"
        css={{
          paddingTop: "clamp(3.6rem, 4.4vw, 5.6rem)",
          display: "flex",
          flexWrap: "wrap",
          gap: "4.8rem 8rem",
        }}
      >
        <article css={{ flex: "999 1 560px", minWidth: "0", maxWidth: "688px" }}>
          <KeyPoints points={props.keyPoints} />
          <div className="prose">{props._rawBody && <PortableText blocks={props._rawBody} />}</div>
          <div
            css={{
              display: "flex",
              alignItems: "center",
              gap: "1.8rem",
              borderTop: "1px solid var(--color-line)",
              paddingTop: "2.6rem",
              marginTop: "4rem",
            }}
          >
            <Portrait />
            <div>
              <p css={{ fontFamily: "Ubuntu, sans-serif" }}>Frank de Vries</p>
              <p css={{ fontSize: "1.7rem", lineHeight: "1.5", margin: "0.4rem 0 0.8rem" }}>
                In mijn blog deel ik als jurist mijn fascinatie voor tech.
              </p>
              <SocialShare href={url} title={title}>
                Deel dit blog via
              </SocialShare>
            </div>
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
          {related.length > 0 && (
            <SidebarSection title={topic ? `Meer over ${inSentence(topic.title)}` : "Meer lezen"}>
              <PostList nodes={related} size="1.9rem" />
            </SidebarSection>
          )}
          {legislation.length > 0 && (
            <SidebarSection title="Wetgeving die ik volg">
              {legislation.map((file) => (
                <div key={file.href} css={{ marginBottom: "2rem" }}>
                  <a
                    className="post-link"
                    href={file.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {file.title}
                  </a>
                  <p className="meta" css={{ marginTop: "0.3rem" }}>
                    {file.status}. {file.detail}
                  </p>
                </div>
              ))}
            </SidebarSection>
          )}
          <p>
            <Link className="anchor" to="/">
              Bekijk al mijn artikelen
            </Link>
          </p>
        </aside>
      </div>
    </>
  );
};

export default BlogPost;
