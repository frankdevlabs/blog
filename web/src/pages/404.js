import React from "react"; // eslint-disable-line no-unused-vars
import { Link } from "gatsby";
import Seo from "../components/seo";
import PageBand from "../components/page-band";

const NotFoundPage = () => (
  <PageBand>
    <h1 className="page-title">ERROR! Pagina niet gevonden!</h1>
    <p className="lead" css={{ marginTop: "2.2rem" }}>
      Deze pagina bestaat niet....{" "}
      <Link className="anchor" to="/">
        Ga terug
      </Link>
    </p>
  </PageBand>
);

export const Head = () => <Seo title="404: Not found" />;

export default NotFoundPage;
