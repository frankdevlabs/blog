import React from "react"; // eslint-disable-line no-unused-vars
import { Link } from "gatsby";
import { getDossierPath } from "../lib/dossiers";

/* Goes to the page of the file, or to GitHub if the file has no page yet. */
const DossierLink = ({ dossier, children, ...props }) =>
  dossier.page ? (
    <Link to={getDossierPath(dossier)} {...props}>
      {children}
    </Link>
  ) : (
    <a href={dossier.repository} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );

export default DossierLink;
