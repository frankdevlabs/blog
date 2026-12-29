import React from "react"; // eslint-disable-line no-unused-vars
import { graphql } from "gatsby";
import { toPlainText } from "../lib/helpers";
import GraphQLErrorList from "../components/graphql-error-list";
import BlogPost from "../components/blog-post";
import Seo from "../components/seo";

export const query = graphql`
  query BlogPostTemplateQuery($id: String!, $relatedIds: [String!]!) {
    post: sanityPost(id: { eq: $id }) {
      id
      readingTimeInMinutes
      publishedAt
      dateString
      datedSlug
      keyPoints
      title
      slug {
        current
      }
      _rawExcerpt(resolveReferences: { maxDepth: 5 })
      _rawBody(resolveReferences: { maxDepth: 8 })
      _rawIntro(resolveReferences: { maxDepth: 5 })
      mainImage {
        alt
        asset {
          gatsbyImageData(fit: FILLMAX, placeholder: DOMINANT_COLOR, width: 1200)
        }
      }
    }
    related: allSanityPost(filter: { id: { in: $relatedIds } }, sort: { publishedAt: DESC }) {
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

const BlogPostTemplate = (props) => {
  const { data, errors, pageContext } = props;
  const post = data && data.post;
  return (
    <>
      {errors && (
        <div>
          <GraphQLErrorList errors={errors} />
        </div>
      )}
      {post && <BlogPost {...post} topic={pageContext.topic} related={data.related.nodes} />}
    </>
  );
};

export const Head = (props) => {
  const { data, errors } = props;
  const post = data && data.post;
  return (
    <>
      {errors && <Seo title="GraphQL Error" />}
      {post && (
        <Seo
          title={post.title || "Untitled"}
          description={toPlainText(post._rawExcerpt)}
          image={{
            url: post.mainImage?.asset?.gatsbyImageData?.images?.fallback?.src,
            alt: post.mainImage?.alt,
          }}
          type="article"
          path={post.datedSlug}
        />
      )}
    </>
  );
};

export default BlogPostTemplate;
