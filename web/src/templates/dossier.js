import React from "react"; // eslint-disable-line no-unused-vars
import { graphql } from "gatsby";
import Dossier from "../components/dossier";
import Seo from "../components/seo";
import { toView } from "../lib/dossiers";

export const query = graphql`
  query DossierTemplateQuery($id: String!) {
    dossier: sanityDossier(id: { eq: $id }) {
      ...DossierCard
      officialId
      seoTitle
      seoDescription
      lead
      routeHeading
      routeExplanation
      routeSteps {
        proposal
        council
        parliament
        negotiation
        adopted
        applicable
      }
      keyPoints
      audiences {
        _key
        title
        text
      }
      changesHeading
      changesIntro
      changes {
        _key
        title
        href
        positions {
          _key
          label
          date
          text
        }
      }
      timeline {
        isMilestone
        links {
          _key
          title
          href
        }
      }
      _rawBody(resolveReferences: { maxDepth: 8 })
      articles {
        id
        title
        externalUrl
        publishedAt
        datedSlug
        dateString
        readingTimeInMinutes
      }
      related {
        id
        title
        slug {
          current
        }
        status
        summary
      }
      sources {
        _key
        title
        href
      }
    }
    terms: allSanityTerm {
      nodes {
        _id
        title
        variants
        explanation
      }
    }
  }
`;

const DossierTemplate = ({ data, pageContext }) => (
  <Dossier {...toView(data.dossier, { today: pageContext.today, terms: data.terms.nodes })} />
);

export const Head = ({ data, pageContext }) => {
  const { pageTitle, seoDescription, path } = toView(data.dossier, { today: pageContext.today });
  return <Seo title={pageTitle} description={seoDescription} contentType="article" path={path} />;
};

export default DossierTemplate;
