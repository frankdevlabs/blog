import React from "react"; // eslint-disable-line no-unused-vars

const STEPS = [
  "Voorstel",
  "Positie Raad",
  "Positie Parlement",
  "Onderhandeling",
  "Vastgesteld",
  "Van toepassing",
];

const STATES = {
  done: { label: "Klaar", bar: { background: "var(--color-primary)" } },
  busy: { label: "Bezig", bar: { background: "var(--color-secondary)" } },
  open: { label: "Nog niet begonnen", bar: { boxShadow: "inset 0 0 0 1px var(--color-muted)" } },
};

const SMALL_SCREEN = "@media (max-width: 700px)";

const visuallyHidden = {
  position: "absolute",
  width: "1px",
  height: "1px",
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
};

const Bar = ({ state, ...props }) => (
  <span
    aria-hidden="true"
    css={{ display: "block", height: "10px", borderRadius: "2px", ...STATES[state].bar }}
    {...props}
  />
);

export const DossierRouteLegend = () => (
  <div className="meta" css={{ display: "flex", flexWrap: "wrap", gap: "0.8rem 2.4rem" }}>
    {Object.entries(STATES).map(([state, { label }]) => (
      <span key={state} css={{ display: "inline-flex", alignItems: "center", gap: "0.8rem" }}>
        <span css={{ width: "24px" }}>
          <Bar state={state} />
        </span>
        {label}
      </span>
    ))}
  </div>
);

/* Shows how far a law is. On small screens there is no room for the names of all steps, so there
   only the current step is written out below the bar. */
const DossierRoute = ({ steps, title }) => {
  const current = steps.indexOf("busy");
  return (
    <>
      <ol
        aria-label={`Stappen van de ${title}`}
        css={{ listStyle: "none", display: "flex", gap: "0.6rem" }}
      >
        {STEPS.map((step, index) => (
          <li
            key={step}
            aria-current={index === current ? "step" : undefined}
            css={{ flex: "1 1 0", minWidth: "0", position: "relative" }}
          >
            <Bar state={steps[index]} />
            <span
              css={{
                display: "block",
                marginTop: "0.8rem",
                fontFamily: "Ubuntu, sans-serif",
                fontWeight: index === current ? "700" : "400",
                fontSize: "1.5rem",
                lineHeight: "1.35",
                color: steps[index] === "open" ? "var(--color-muted)" : "inherit",
                [SMALL_SCREEN]: visuallyHidden,
              }}
            >
              {step}
              <span css={visuallyHidden}>{`: ${STATES[steps[index]].label.toLowerCase()}`}</span>
            </span>
          </li>
        ))}
      </ol>
      {current >= 0 && (
        <p
          aria-hidden="true"
          css={{
            display: "none",
            marginTop: "0.8rem",
            fontFamily: "Ubuntu, sans-serif",
            fontSize: "1.6rem",
            lineHeight: "1.4",
            [SMALL_SCREEN]: { display: "block" },
          }}
        >
          {`Stap ${current + 1} van ${STEPS.length}: ${STEPS[current][0].toLowerCase()}${STEPS[
            current
          ].slice(1)}`}
        </p>
      )}
    </>
  );
};

export default DossierRoute;
