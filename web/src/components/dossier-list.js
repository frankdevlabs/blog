import React from "react"; // eslint-disable-line no-unused-vars
import { Link } from "gatsby";
import { DossierCards } from "./dossier-card";

/* The digital legislation on the homepage: the dossiers that the Studio marks for it. */
const DossierList = ({ dossiers }) => {
  if (dossiers.length === 0) return null;
  return (
    <section id="digitale-wetgeving" css={{ paddingTop: "7.2rem" }}>
      <h2 className="section-title">Digitale wetgeving die ik volg</h2>
      <p css={{ fontSize: "1.7rem", margin: "0.8rem 0 2.8rem" }}>
        Europese wetten en voorstellen over AI, data, cloud en chips. Per dossier lees je waar het
        staat en wat de volgende stap is.{" "}
        <Link className="anchor" to="/dossiers/">
          Bekijk alle dossiers
        </Link>
      </p>
      <DossierCards dossiers={dossiers} />
    </section>
  );
};

export default DossierList;
