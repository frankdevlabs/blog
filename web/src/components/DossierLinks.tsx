export type DossierLink = {
  id?: string;
  path: string;
  title: string;
  status?: string;
  summary?: string;
};

/* Links to dossiers for a sidebar. The dossiers come from `toLink` in src/lib/dossiers.js. */
const DossierLinks = ({ dossiers }: { dossiers: DossierLink[] }) =>
  dossiers.map(({ id, path, title, status, summary }) => (
    <div key={id || path} className="dossier-link">
      <a href={path} className="post-link">
        {title}
      </a>
      <p className="meta">
        {[status, summary].filter(Boolean).join(". ")}
        {status && !summary && "."}
      </p>
    </div>
  ));

export default DossierLinks;
