import React from "react"; // eslint-disable-line no-unused-vars
import { GatsbyImage } from "gatsby-plugin-image";
import { getGatsbyImageData } from "gatsby-source-sanity";
import clientConfig from "../../client-config";

const Figure = ({ node }) => {
  if (!node || !node.asset || !node.asset._id) {
    return null;
  }
  const fluidProps = getGatsbyImageData(node.asset._id, { maxWidth: 675 }, clientConfig.sanity);
  return (
    <figure
      css={{
        margin: "3.2rem 0",
      }}
    >
      <GatsbyImage image={fluidProps} alt={node.alt} />
      {node.caption && <figcaption>{node.caption}</figcaption>}
    </figure>
  );
};

export default Figure;
