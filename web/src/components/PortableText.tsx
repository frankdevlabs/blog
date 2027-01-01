import {
  PortableText as BasePortableText,
  type PortableTextBlockComponent,
  type PortableTextComponents,
  type PortableTextProps,
} from "@portabletext/react";
import { createElement } from "react";
import { getOwnPath } from "../lib/links.js";
import { getBlogUrl } from "../lib/urls";
import Code from "./Code";
import Figure from "./Figure";
import Note, { BlockWithNotes } from "./Note";

/*
 * A text from Sanity: an article, a page, the free text of a dossier or a note. These parts are
 * React components because the page /voorvertoning/ draws a dossier in the browser. On every other
 * page they are turned into HTML during the build, and no React reaches the reader.
 */
const Block: PortableTextBlockComponent = ({ value, children }) => {
  const style = value.style || "normal";
  /* A paragraph inside a note. A note has no notes of its own. */
  if (style === "normal-note") return <p>{children}</p>;
  const tag = /^h\d$/.test(style) ? style : style === "blockquote" ? "blockquote" : "p";
  return <BlockWithNotes block={value}>{createElement(tag, null, children)}</BlockWithNotes>;
};

const components: PortableTextComponents = {
  types: {
    mainImage: Figure,
    codesnippet: Code,
  },
  block: Block,
  listItem: ({ value, children }) => (
    <li>
      <BlockWithNotes block={value}>{children}</BlockWithNotes>
    </li>
  ),
  marks: {
    internalLink: ({ value, children }) => {
      const reference = value?.reference;
      const slug = reference?.slug?.current;
      if (slug && reference._type === "post") {
        return (
          <a className="anchor" href={getBlogUrl(reference.publishedAt, slug)}>
            {children}
          </a>
        );
      }
      if (slug && reference._type === "author") {
        return (
          <a className="anchor" href={`/${slug}/`}>
            {children}
          </a>
        );
      }
      return <mark>{children}</mark>;
    },
    /* A link without an address in the CMS stays plain text: a link that goes nowhere confuses.
       A link to a page of this website, such as another dossier, opens in the same tab. */
    link: ({ value, children }) => {
      if (!value?.href) return <>{children}</>;
      const ownPath = getOwnPath(value.href);
      return ownPath ? (
        <a className="anchor" href={ownPath}>
          {children}
        </a>
      ) : (
        <a target="_blank" rel="noopener noreferrer external" className="anchor" href={value.href}>
          {children}
        </a>
      );
    },
    note: ({ markKey, children }) => <Note markKey={markKey}>{children}</Note>,
  },
};

const PortableText = ({ value }: { value?: PortableTextProps["value"] | null }) =>
  value ? (
    <BasePortableText value={value} components={components} onMissingComponent={false} />
  ) : null;

export default PortableText;
