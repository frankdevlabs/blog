import React from "react"; // eslint-disable-line no-unused-vars
import Seo from "../components/seo";
import { graphql, Link } from "gatsby";
import PortableText from "../components/portable-text";
import SocialShare from "../components/share";
import ReadMore from "../components/read-more";
import PageBand from "../components/page-band";
import Portrait from "../components/portrait";

export const query = graphql`
  query AboutPageQuery {
    bio: sanityAuthor(name: { eq: "Frank de Vries" }) {
      id
      name
      _rawBio
    }
  }
`;

const AboutPage = (props) => {
  const title = "Over mij";
  const url = process.env.GATSBY_HOME_PAGE + "/about/";
  return (
    <>
      <PageBand>
        <div css={{ display: "flex", alignItems: "center", gap: "2.4rem", marginBottom: "2.2rem" }}>
          <Portrait />
          <h1 className="page-title">Hi, ik ben Frank</h1>
        </div>
        <p className="lead">In mijn blog deel ik als jurist mijn fascinatie voor tech.</p>
      </PageBand>
      <div className="wrap" css={{ paddingTop: "clamp(3.6rem, 4.4vw, 5.6rem)" }}>
        <div className="prose">
          {props.data.bio._rawBio && <PortableText blocks={props.data.bio._rawBio} />}
        </div>
        <SocialShare href={url} title={title}>
          Deel deze pagina via
        </SocialShare>
        <ReadMore>
          <p>
            Bekijk dan{" "}
            <Link className="anchor" to="/">
              mijn blogs.
            </Link>
          </p>
        </ReadMore>
      </div>
    </>
  );
};

export const Head = () => (
  <Seo
    title="Over mij"
    description="In mijn blog deel ik als jurist mijn fascinatie voor tech."
    type="website"
    path="/about/"
  />
);

export default AboutPage;
