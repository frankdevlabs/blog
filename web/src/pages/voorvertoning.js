import React, { useEffect, useState } from "react"; // eslint-disable-line no-unused-vars
import Dossier from "../components/dossier";
import STUDIO_ORIGINS from "../../studio-origins";
import { fromStudio, getToday, toView } from "../lib/dossiers";

/**
 * Shows a dossier that is not published yet, inside the Studio.
 *
 * The tab "Voorvertoning" of a dossier in the Studio loads this page in a frame and sends the draft
 * to it. The draft never leaves the browser, so this page needs no key and holds no content itself.
 *
 * Only messages from the Studio are drawn: its addresses are in studio-origins.js. The same list
 * decides who may show this page in a frame (see gatsby-config.js).
 */
const PreviewPage = () => {
  const [view, setView] = useState(null);

  useEffect(() => {
    const onMessage = ({ origin, data }) => {
      if (!STUDIO_ORIGINS.includes(origin)) return;
      if (!data || data.type !== "dossier-preview" || !data.document) return;
      setView(
        toView(fromStudio(data.document, data.linked), { today: getToday(), terms: data.terms }),
      );
    };
    // The other pages of the website refuse to be shown in a frame, so a link to them would leave
    // the frame empty. Links to other websites open in a new tab and keep working.
    const onClick = (event) => {
      const link = event.target.closest && event.target.closest("a");
      if (window.parent !== window && link && link.target !== "_blank") event.preventDefault();
    };
    window.addEventListener("message", onMessage);
    document.addEventListener("click", onClick, true);
    // Tells the Studio that the page can take a draft. The message itself holds nothing.
    if (window.parent !== window) window.parent.postMessage({ type: "dossier-preview-ready" }, "*");
    return () => {
      window.removeEventListener("message", onMessage);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  if (view) return <Dossier {...view} />;
  return (
    <div className="wrap" css={{ paddingTop: "clamp(4rem, 4.6vw, 6rem)" }}>
      <h1 className="page-title">Voorvertoning</h1>
      <p css={{ marginTop: "2rem", maxWidth: "688px" }}>
        Deze pagina toont een dossier dat nog niet is gepubliceerd. Ze werkt alleen vanuit het
        tabblad Voorvertoning in de Studio.
      </p>
    </div>
  );
};

export const Head = () => (
  <>
    <title>Voorvertoning</title>
    <meta name="robots" content="noindex" />
  </>
);

export default PreviewPage;
