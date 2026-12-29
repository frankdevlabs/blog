import React from "react"; // eslint-disable-line no-unused-vars

/* The part of the navy band that belongs to the page. It continues the band of the header. */
const PageBand = ({ children }) => (
  <div className="band">
    <div
      className="wrap"
      css={{
        paddingTop: "clamp(3.2rem, 4.4vw, 6rem)",
        paddingBottom: "clamp(3.4rem, 4.4vw, 5.6rem)",
      }}
    >
      {children}
    </div>
  </div>
);

export default PageBand;
