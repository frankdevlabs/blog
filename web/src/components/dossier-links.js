import React from "react"; // eslint-disable-line no-unused-vars
import { Link } from "gatsby";

/* Links to dossiers for a sidebar. The dossiers come from `toLink` in src/lib/dossiers.js. */
const DossierLinks = ({ dossiers }) =>
  dossiers.map(({ id, path, title, status, summary }) => (
    <div key={id || path} css={{ marginBottom: "2rem" }}>
      <Link to={path} className="post-link">
        {title}
      </Link>
      <p className="meta" css={{ marginTop: "0.3rem" }}>
        {[status, summary].filter(Boolean).join(". ")}
        {status && !summary && "."}
      </p>
    </div>
  ));

export default DossierLinks;
