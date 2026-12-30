import React from "react"; // eslint-disable-line no-unused-vars
import { graphql } from "gatsby";
import {
  mapEdgesToNodes,
  filterOutDocsWithoutSlugs,
  filterOutDocsPublishedInTheFuture,
} from "../lib/helpers";
import GraphQLErrorList from "../components/graphql-error-list";
import Seo from "../components/seo";
import { toCard } from "../lib/dossiers";
import { groupByTopic } from "../lib/topics";
import PageBand from "../components/page-band";
import Portrait from "../components/portrait";
import PostList from "../components/post-list";
import TopicSection from "../components/topic-section";
import DossierList from "../components/dossier-list";

const LATEST_POSTS = 3;

export const query = graphql`
  query IndexPageQuery {
    site: sanitySiteSettings(_id: { regex: "/(drafts.|)siteSettings/" }) {
      title
      description
      keywords
    }
    posts: allSanityPost(
      sort: { publishedAt: DESC }
      filter: { slug: { current: { ne: null } }, publishedAt: { ne: null } }
    ) {
      edges {
        node {
          id
          publishedAt
          externalUrl
          datedSlug
          dateString
          readingTimeInMinutes
          title
          categories {
            title
          }
          slug {
            current
          }
        }
      }
    }
    dossiers: allSanityDossier(
      filter: { showOnHomepage: { eq: true }, slug: { current: { ne: null } } }
      sort: { order: ASC }
    ) {
      nodes {
        ...DossierCard
      }
    }
  }
`;

const IndexPage = (props) => {
  const { data, errors } = props;

  if (errors) {
    return (
      <>
        <GraphQLErrorList errors={errors} />
      </>
    );
  }

  const postNodes = (data || {}).posts
    ? mapEdgesToNodes(data.posts)
        .filter(filterOutDocsWithoutSlugs)
        .filter(filterOutDocsPublishedInTheFuture)
    : [];

  return (
    <>
      <PageBand>
        <div css={{ display: "flex", flexWrap: "wrap", gap: "3.6rem 7.2rem" }}>
          <div css={{ flex: "1 1 440px", minWidth: "0" }}>
            <h1
              css={{
                fontWeight: "700",
                fontSize: "clamp(5.2rem, 7.4vw, 9.2rem)",
                lineHeight: "1",
                letterSpacing: "-0.06em",
              }}
            >
              Frank’s Blog
            </h1>
            <p
              css={{
                fontFamily: "Ubuntu, sans-serif",
                fontWeight: "400",
                fontSize: "clamp(2.1rem, 2.2vw, 2.7rem)",
                lineHeight: "1.35",
                marginTop: "1.8rem",
                color: "var(--color-secondary)",
              }}
            >
              Hier schrijf ik over legal en tech.
            </p>
            <div
              css={{
                display: "flex",
                alignItems: "center",
                gap: "1.8rem",
                marginTop: "3.2rem",
                maxWidth: "400px",
              }}
            >
              <Portrait />
              <p css={{ fontSize: "1.7rem", lineHeight: "1.55" }}>
                In mijn blog deel ik als jurist mijn fascinatie voor tech.
              </p>
            </div>
          </div>
          <section css={{ flex: "1 1 400px", minWidth: "0" }}>
            <h2 css={{ fontWeight: "500", fontSize: "2rem", marginBottom: "1.2rem" }}>Nieuw</h2>
            <PostList nodes={postNodes.slice(0, LATEST_POSTS)} size="1.9rem" />
          </section>
        </div>
      </PageBand>
      <div className="wrap" css={{ paddingTop: "clamp(4rem, 4.6vw, 6rem)" }}>
        <h2 className="section-title" css={{ marginBottom: "2.6rem" }}>
          Artikelen per onderwerp
        </h2>
        <div
          css={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))",
            gap: "4.4rem 5.6rem",
            alignItems: "start",
          }}
        >
          {groupByTopic(postNodes).map((topic) => (
            <TopicSection key={topic.id} {...topic} />
          ))}
        </div>
        <DossierList
          dossiers={data.dossiers.nodes.map((dossier) => toCard(dossier, props.pageContext.today))}
        />
      </div>
    </>
  );
};

export const Head = (props) => {
  const { data, errors } = props;

  if (errors) {
    return (
      <>
        <GraphQLErrorList errors={errors} />
      </>
    );
  }

  const site = (data || {}).site;

  if (!site) {
    throw new Error(
      'Missing "Site settings". Open the studio at http://localhost:3333 and add some content to "Site settings" and restart the development server.',
    );
  }
  return (
    <Seo
      title={site.title}
      description={site.description}
      keywords={site.keywords}
      contentType="website"
      path="/"
    />
  );
};

export default IndexPage;
