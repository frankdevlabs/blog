import React from "react"; // eslint-disable-line no-unused-vars
import { StaticImage } from "gatsby-plugin-image";

const Portrait = () => (
  <StaticImage
    src="../assets/img/ik.png"
    alt="Portret van Frank de Vries"
    layout="fixed"
    width={80}
    height={80}
    placeholder="dominantColor"
    style={{ flex: "none", borderRadius: "50%" }}
    imgStyle={{ borderRadius: "50%" }}
  />
);

export default Portrait;
