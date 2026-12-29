import React from "react"; // eslint-disable-line no-unused-vars
import { LEGISLATION, LEGISLATION_AS_OF } from "../data/legislation";

const cell = {
  textAlign: "left",
  verticalAlign: "top",
  borderTop: "1px solid var(--color-line)",
  padding: "1.4rem 0",
};

const LegislationTable = () => (
  <section css={{ paddingTop: "7.2rem" }}>
    <h2 className="section-title">Wetgeving die ik volg</h2>
    <p css={{ fontSize: "1.7rem", margin: "0.8rem 0 2.6rem" }}>
      Mijn openbare dossiers op GitHub. Stand op {LEGISLATION_AS_OF}.
    </p>
    <table css={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr css={{ "& th": { textAlign: "left", fontWeight: "500", paddingBottom: "1rem" } }}>
          <th scope="col" className="meta" css={{ width: "40%" }}>
            Dossier
          </th>
          <th scope="col" className="meta">
            Stand
          </th>
        </tr>
      </thead>
      <tbody>
        {LEGISLATION.map(({ title, href, status, detail }) => (
          <tr key={href}>
            <th scope="row" css={{ ...cell, paddingRight: "2rem", lineHeight: "1.4" }}>
              <a className="post-link" href={href} target="_blank" rel="noopener noreferrer">
                {title}
              </a>
            </th>
            <td css={{ ...cell, fontSize: "1.7rem", lineHeight: "1.5" }}>
              <div
                css={{
                  fontFamily: "Ubuntu, sans-serif",
                  fontSize: "1.6rem",
                  color: "var(--color-accent)",
                }}
              >
                {status}
              </div>
              {detail}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>
);

export default LegislationTable;
