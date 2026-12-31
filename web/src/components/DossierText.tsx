import PortableText from "./PortableText";

export type TextWithTerms = { text: string; block?: unknown } | null | undefined;

/* A paragraph of a dossier. If the text holds a term from the CMS, the term gets the card that the
   notes in articles use. `value` comes from `toView` in src/lib/dossiers.js. */
const DossierText = ({ value, className }: { value: TextWithTerms; className?: string }) => {
  if (!value) return null;
  if (!value.block) return <p className={className}>{value.text}</p>;
  return (
    <div className={className}>
      <PortableText value={[value.block] as never} />
    </div>
  );
};

export default DossierText;
