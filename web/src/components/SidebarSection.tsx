import type { ReactNode } from "react";

const SidebarSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="sidebar-section">
    <h2 className="sidebar-title">{title}</h2>
    {children}
  </section>
);

export default SidebarSection;
