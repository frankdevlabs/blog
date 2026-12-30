import React from "react"; // eslint-disable-line no-unused-vars
import { graphql } from "gatsby";
import { DossierCards } from "../components/dossier-card";
import PageBand from "../components/page-band";
import Seo from "../components/seo";
import { toCard } from "../lib/dossiers";

const TITLE = "Digitale wetgeving die ik volg";
const DESCRIPTION =
  "Europese wetten en voorstellen over AI, data, cloud en chips, in gewone taal. Per dossier lees je wat er verandert, waar het staat en wat de volgende stap is.";

export const query = graphql`
  query DossiersPageQuery {
    dossiers: allSanityDossier(filter: { slug: { current: { ne: null } } }, sort: { order: ASC }) {
      nodes {
        ...DossierCard
      }
    }
  }
`;

/* Laws come first: what applies already weighs more than a plan. */
const GROUPS = [
  { kind: "law", title: "Aangenomen wetten" },
  { kind: "proposal", title: "Voorstellen, nog geen wet" },
];

const DossiersPage = ({ data, pageContext }) => {
  const dossiers = data.dossiers.nodes.map((dossier) => toCard(dossier, pageContext.today));
  return (
    <>
      <PageBand>
        <h1 className="page-title" css={{ maxWidth: "920px" }}>
          {TITLE}
        </h1>
        <p className="lead" css={{ marginTop: "2.2rem" }}>
          Europese wetten en voorstellen over AI, data, cloud en chips. Per dossier lees je in
          gewone taal wat er verandert, waar het staat en wat de volgende stap is.
        </p>
      </PageBand>
      <div className="wrap" css={{ paddingTop: "clamp(4rem, 4.6vw, 6rem)" }}>
        {GROUPS.map(({ kind, title }) => ({
          title,
          dossiers: dossiers.filter((dossier) => dossier.kind === kind),
        }))
          .filter((group) => group.dossiers.length > 0)
          .map((group) => (
            <section key={group.title} css={{ "& + &": { paddingTop: "7.2rem" } }}>
              <h2 className="section-title" css={{ marginBottom: "2.8rem" }}>
                {group.title}
              </h2>
              <DossierCards dossiers={group.dossiers} />
            </section>
          ))}
      </div>
    </>
  );
};

export const Head = () => <Seo title={TITLE} description={DESCRIPTION} path="/dossiers/" />;

export default DossiersPage;
