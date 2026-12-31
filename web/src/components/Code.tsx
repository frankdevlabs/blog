import Prism from "prismjs";

type Props = { value: { language?: string; code?: string } };

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* A code example. The colors are added while the page is made, so the reader needs no script. */
const Code = ({ value: { language = "", code = "" } }: Props) => {
  const grammar = Prism.languages[language];
  const html = grammar ? Prism.highlight(code, grammar, language) : escape(code);
  return (
    <div className="code-container">
      <pre className={`language-${language}`} data-language={language} tabIndex={-1}>
        <code className={`language-${language}`} dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  );
};

export default Code;
