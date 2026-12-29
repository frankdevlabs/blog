import React from "react"; // eslint-disable-line no-unused-vars

const ReadMore = (props) => {
  return (
    <section
      css={{
        maxWidth: "688px",
        borderTop: "1px solid var(--color-line)",
        paddingTop: "2.6rem",
        marginTop: "4rem",
      }}
    >
      <h2 className="sidebar-title">Meer lezen?</h2>
      {props.children}
    </section>
  );
};

export default ReadMore;
