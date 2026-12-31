import PostLink, { type PostNode } from "./PostLink";

type Props = {
  id?: string;
  nodes: PostNode[];
  /* Posts after the first `limit` stay in the HTML, but are hidden until "Toon alle" is pressed. */
  limit?: number;
  size?: string;
};

const PostList = ({ id, nodes, limit = nodes.length, size }: Props) => (
  <ul id={id} className="post-list">
    {nodes.map((node, index) => (
      <li key={node.id || node.datedSlug || node.title} hidden={index >= limit}>
        <PostLink node={node} size={size} />
      </li>
    ))}
  </ul>
);

export default PostList;
