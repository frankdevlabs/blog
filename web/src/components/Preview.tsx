import { useEffect, useState } from "react";
import { fromStudio, getToday, toView } from "../lib/dossiers.js";
import Dossier, { type DossierView } from "./Dossier";

/**
 * Shows a dossier that is not published yet, inside the Studio.
 *
 * The tab "Voorvertoning" of a dossier in the Studio loads the page /voorvertoning/ in a frame and
 * sends the draft to it. The draft never leaves the browser, so the page needs no key and holds no
 * content itself. This is the one place where React runs in the browser: it draws the same
 * components that the build turns into the pages of the dossiers.
 *
 * Only messages from the Studio are drawn: `studioOrigins` holds its addresses. The same list
 * decides who may show the page in a frame (see the headers in astro.config.mjs).
 */
const Preview = ({ studioOrigins, homePage }: { studioOrigins: string[]; homePage: string }) => {
  const [view, setView] = useState<DossierView | null>(null);

  useEffect(() => {
    const onMessage = ({ origin, data }: MessageEvent) => {
      if (!studioOrigins.includes(origin)) return;
      if (!data || data.type !== "dossier-preview" || !data.document) return;
      setView(
        toView(fromStudio(data.document, data.linked), {
          today: getToday(),
          terms: data.terms,
        }) as DossierView,
      );
    };
    // The other pages of the website refuse to be shown in a frame, so a link to them would leave
    // the frame empty. Links to other websites open in a new tab and keep working.
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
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
  }, [studioOrigins]);

  if (view) return <Dossier {...view} homePage={homePage} />;
  return (
    <div className="wrap preview-empty">
      <h1 className="page-title">Voorvertoning</h1>
      <p>
        Deze pagina toont een dossier dat nog niet is gepubliceerd. Ze werkt alleen vanuit het
        tabblad Voorvertoning in de Studio.
      </p>
    </div>
  );
};

export default Preview;
