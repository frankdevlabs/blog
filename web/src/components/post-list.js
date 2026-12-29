import React from "react"; // eslint-disable-line no-unused-vars
import PostLink from "./post-link";

/* Posts after the first `limit` stay in the HTML, but are hidden. */
const PostList = ({ id, nodes, limit = nodes.length, size }) => (
  <ul id={id} css={{ listStyle: "none", width: "100%" }}>
    {nodes.map((node, index) => (
      <li
        key={node.id}
        hidden={index >= limit}
        css={{ borderTop: "1px solid var(--color-line)", padding: "1.2rem 0 1.4rem" }}
      >
        <PostLink node={node} size={size} />
      </li>
    ))}
  </ul>
);

export default PostList;
