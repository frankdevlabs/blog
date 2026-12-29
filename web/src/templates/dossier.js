import React from "react"; // eslint-disable-line no-unused-vars
import { graphql } from "gatsby";
import Dossier from "../components/dossier";
import Seo from "../components/seo";
import { AS_OF, DOSSIERS } from "../data/dossiers";
import { AS_OF_LABEL, getDossierPath } from "../lib/dossiers";

export const query = graphql`
  query DossierTemplateQuery($articles: [String!]!) {
    articles: allSanityPost(
      filter: { slug: { current: { in: $articles } } }
      sort: { publishedAt: DESC }
    ) {
      nodes {
        id
        title
        externalUrl
        datedSlug
        dateString
        readingTimeInMinutes
      }
    }
  }
`;

const findDossier = (id) => DOSSIERS.find((dossier) => dossier.id === id);

const DossierTemplate = ({ data, pageContext }) => {
  const dossier = findDossier(pageContext.dossierId);
  return (
    <Dossier
      {...dossier}
      path={getDossierPath(dossier)}
      articles={data.articles.nodes}
      asOf={AS_OF}
      asOfLabel={AS_OF_LABEL}
    />
  );
};

export const Head = ({ pageContext }) => {
  const dossier = findDossier(pageContext.dossierId);
  return (
    <Seo
      title={dossier.page.title}
      description={dossier.page.description}
      contentType="article"
      path={getDossierPath(dossier)}
    />
  );
};

export default DossierTemplate;
