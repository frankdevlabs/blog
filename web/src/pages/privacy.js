import React from "react"; // eslint-disable-line no-unused-vars
import Seo from "../components/seo";
import { graphql, Link } from "gatsby";
import PortableText from "../components/portable-text";
import { toPlainText } from "../lib/helpers";
import PageBand from "../components/page-band";
import ReadMore from "../components/read-more";

export const query = graphql`
  query PrivacyPageQuery {
    sanityPage(slug: { current: { eq: "privacy" } }) {
      id
      title
      _rawExcerpt(resolveReferences: { maxDepth: 5 })
      _rawBody(resolveReferences: { maxDepth: 5 })
      slug {
        current
      }
      mainImage {
        asset {
          gatsbyImageData(fit: FILLMAX, placeholder: DOMINANT_COLOR)
        }
      }
    }
  }
`;

const PrivacyPage = (props) => {
  const { title, _rawExcerpt, _rawBody } = props.data.sanityPage;
  return (
    <>
      <PageBand>
        <h1 className="page-title">{title}</h1>
        {_rawExcerpt && (
          <div className="lead" css={{ marginTop: "2.2rem" }}>
            <PortableText blocks={_rawExcerpt} />
          </div>
        )}
      </PageBand>
      <div className="wrap" css={{ paddingTop: "clamp(3.6rem, 4.4vw, 5.6rem)" }}>
        <div className="prose">{_rawBody && <PortableText blocks={_rawBody} />}</div>
        <ReadMore>
          <p>
            Terug naar de{" "}
            <Link className="anchor" to="/">
              homepage.
            </Link>
          </p>
        </ReadMore>
      </div>
    </>
  );
};

export const Head = (props) => (
  <Seo
    title={props.data.sanityPage.title}
    description={toPlainText(props.data.sanityPage._rawExcerpt)}
    type="website"
    path={"/" + props.data.sanityPage.slug.current + "/"}
    image={props.data.sanityPage.mainImage}
  />
);

export default PrivacyPage;
