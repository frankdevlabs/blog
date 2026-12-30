import React from "react"; // eslint-disable-line no-unused-vars

const DOT = {
  past: { background: "var(--color-primary)" },
  now: { background: "var(--color-secondary)" },
  future: { boxShadow: "inset 0 0 0 2px var(--color-muted)" },
};

const TimelineItem = ({ kind, label, text }) => (
  <li
    css={{
      position: "relative",
      padding: "0 0 2.2rem 3.2rem",
      "&:not(:last-child)::before": {
        content: '""',
        position: "absolute",
        left: "6px",
        top: "20px",
        bottom: "-6px",
        width: "2px",
        background: "var(--color-line)",
      },
    }}
  >
    <span
      aria-hidden="true"
      css={{
        position: "absolute",
        left: "0",
        top: "5px",
        width: "14px",
        height: "14px",
        borderRadius: "50%",
        ...DOT[kind],
      }}
    />
    <p
      css={{
        fontFamily: "Ubuntu, sans-serif",
        fontWeight: kind === "now" ? "700" : "500",
        fontSize: "1.6rem",
        lineHeight: "1.5",
      }}
    >
      {label}
    </p>
    {text && <p css={{ fontSize: "1.6rem", lineHeight: "1.5", marginTop: "0.2rem" }}>{text}</p>}
  </li>
);

/* `today` is the date on which the website was built: that date decides what is over. */
const DossierTimeline = ({ past, future, today }) => (
  <ol css={{ listStyle: "none" }}>
    {past.map(({ key, ...moment }) => (
      <TimelineItem key={key} kind="past" {...moment} />
    ))}
    <TimelineItem kind="now" label={`Stand op ${today}`} />
    {future.map(({ key, ...moment }) => (
      <TimelineItem key={key} kind="future" {...moment} />
    ))}
  </ol>
);

export default DossierTimeline;
