import React from "react"; // eslint-disable-line no-unused-vars

const SidebarSection = ({ title, children }) => (
  <section css={{ borderTop: "4px solid var(--color-secondary)", paddingTop: "1.4rem" }}>
    <h2 className="sidebar-title" css={{ marginBottom: "1.6rem" }}>
      {title}
    </h2>
    {children}
  </section>
);

export default SidebarSection;
