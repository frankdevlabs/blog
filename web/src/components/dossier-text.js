import React from "react"; // eslint-disable-line no-unused-vars
import PortableText from "./portable-text";

/* A paragraph of a dossier. If the text holds a term from the CMS, the term gets the card that the
   notes in articles use. `value` comes from `toView` in src/lib/dossiers.js. */
const DossierText = ({ value, className }) => {
  if (!value) return null;
  if (!value.block) return <p className={className}>{value.text}</p>;
  return (
    <div className={className}>
      <PortableText blocks={[value.block]} />
    </div>
  );
};

export default DossierText;
