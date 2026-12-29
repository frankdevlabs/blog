import React from "react"; // eslint-disable-line no-unused-vars
import BlockContent from "@sanity/block-content-to-react";
import { Link } from "gatsby";
import Figure from "./figure";
import { getBlogUrl } from "../lib/helpers";
import Note, { BlockWithNotes } from "./note";

const BlockRenderer = (props) => {
  const { style = "normal" } = props.node;
  if (style === "normal-note") return <span>{props.children} </span>;

  if (/^h\d/.test(style)) {
    return (
      <BlockWithNotes node={props.node}>
        {React.createElement(style, null, props.children)}
      </BlockWithNotes>
    );
  }

  if (style === "blockquote") {
    return (
      <BlockWithNotes node={props.node}>
        <blockquote
          css={{
            borderLeft: "4px solid var(--color-secondary)",
            paddingLeft: "2rem",
            marginBottom: "2rem",
            fontStyle: "italic",
          }}
        >
          {props.children}
        </blockquote>
      </BlockWithNotes>
    );
  }

  if (style === "normal") {
    return (
      <BlockWithNotes node={props.node}>
        <p>{props.children}</p>
      </BlockWithNotes>
    );
  }

  // Fall back to default handling
  return BlockContent.defaultSerializers.types.block(props);
};

const ListItemRenderer = ({ node, children }) => (
  <li>
    <BlockWithNotes node={node}>{children}</BlockWithNotes>
  </li>
);

const serializers = {
  types: {
    // eslint-disable-next-line react/display-name
    authorReference: ({ node }) => <span>{node.author.name}</span>,
    mainImage: Figure,
    // eslint-disable-next-line react/display-name
    codesnippet: (props) => (
      <div className="code-container">
        <pre
          className={`language-${props.node.language}`}
          data-language={props.node.language}
          tabIndex="-1"
        >
          <code className={`language-${props.node.language}`}>{props.node.code}</code>
        </pre>
      </div>
    ),
    block: BlockRenderer,
  },
  listItem: ListItemRenderer,
  marks: {
    // eslint-disable-next-line react/display-name
    internalLink: ({ children, mark }) => {
      if (mark.reference && mark.reference.slug && mark.reference._type === "post") {
        return (
          <Link className="anchor" to={getBlogUrl(mark.reference.publishedAt, mark.reference.slug)}>
            {children}
          </Link>
        );
      } else if (mark.reference && mark.reference.slug && mark.reference._type === "author") {
        return (
          <Link className="anchor" to={"/" + mark.reference.slug.current + "/"}>
            {children}
          </Link>
        );
      }
      return (
        <>
          <mark>{children}</mark>
        </>
      );
    },
    // eslint-disable-next-line react/display-name
    link: ({ mark, children }) => {
      return (
        <a target="_blank" rel="noopener noreferrer external" className="anchor" href={mark.href}>
          {children}
        </a>
      );
    },
    // eslint-disable-next-line react/display-name
    note: ({ mark, children }) => {
      return <Note mark={mark}>{children}</Note>;
    },
  },
};

export default serializers;
