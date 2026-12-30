import React from "react"; // eslint-disable-line no-unused-vars

/* A proposal goes through six steps. A law shows the dates on which its parts start to apply. */
const STATES = {
  steps: {
    done: { label: "Klaar", bar: { background: "var(--color-primary)" } },
    busy: { label: "Bezig", bar: { background: "var(--color-secondary)" } },
    open: {
      label: "Nog niet begonnen",
      bar: { boxShadow: "inset 0 0 0 1px var(--color-muted)" },
    },
  },
  milestones: {
    done: { label: "Al ingegaan", bar: { background: "var(--color-primary)" } },
    open: { label: "Gaat later in", bar: { boxShadow: "inset 0 0 0 1px var(--color-muted)" } },
  },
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
    css={{ display: "block", height: "10px", borderRadius: "2px", ...state.bar }}
    {...props}
  />
);

export const DossierRouteLegend = ({ kind }) => (
  <div className="meta" css={{ display: "flex", flexWrap: "wrap", gap: "0.8rem 2.4rem" }}>
    {Object.entries(STATES[kind]).map(([name, state]) => (
      <span key={name} css={{ display: "inline-flex", alignItems: "center", gap: "0.8rem" }}>
        <span css={{ width: "24px" }}>
          <Bar state={state} />
        </span>
        {state.label}
      </span>
    ))}
  </div>
);

/* Shows how far a proposal is. On small screens there is no room for the names of all steps, so
   there only the current step is written out below the bar. */
const Steps = ({ items, title }) => {
  const states = STATES.steps;
  const current = items.findIndex(({ state }) => state === "busy");
  return (
    <>
      <ol
        aria-label={`Stappen van de ${title}`}
        css={{ listStyle: "none", display: "flex", gap: "0.6rem" }}
      >
        {items.map((step, index) => (
          <li
            key={step.key}
            aria-current={index === current ? "step" : undefined}
            css={{ flex: "1 1 0", minWidth: "0", position: "relative" }}
          >
            <Bar state={states[step.state]} />
            <span
              css={{
                display: "block",
                marginTop: "0.8rem",
                fontFamily: "Ubuntu, sans-serif",
                fontWeight: index === current ? "700" : "400",
                fontSize: "1.5rem",
                lineHeight: "1.35",
                color: step.state === "open" ? "var(--color-muted)" : "inherit",
                [SMALL_SCREEN]: visuallyHidden,
              }}
            >
              {step.title}
              <span css={visuallyHidden}>{`: ${states[step.state].label.toLowerCase()}`}</span>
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
          {`Stap ${current + 1} van ${items.length}: ${items[current].title[0].toLowerCase()}${items[
            current
          ].title.slice(1)}`}
        </p>
      )}
    </>
  );
};

/* Shows when which part of a law applies. The dates are moments from the timeline of the dossier. */
const Milestones = ({ items, title }) => {
  const states = STATES.milestones;
  return (
    <ol
      aria-label={`Wanneer geldt wat van de ${title}`}
      css={{
        listStyle: "none",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))",
        gap: "2rem 0.6rem",
      }}
    >
      {items.map((item) => (
        <li key={item.key} aria-current={item.isNext ? "step" : undefined}>
          <Bar state={states[item.state]} />
          <p
            css={{
              marginTop: "0.8rem",
              fontFamily: "Ubuntu, sans-serif",
              fontWeight: item.isNext ? "700" : "500",
              fontSize: "1.6rem",
              lineHeight: "1.4",
            }}
          >
            {item.label}
            <span css={visuallyHidden}>{`: ${states[item.state].label.toLowerCase()}`}</span>
          </p>
          <p
            css={{
              fontSize: "1.6rem",
              lineHeight: "1.5",
              marginTop: "0.2rem",
              paddingRight: "1.4rem",
              textWrap: "pretty",
            }}
          >
            {item.text}
          </p>
        </li>
      ))}
    </ol>
  );
};

/* `route` comes from `getRoute` in src/lib/dossiers.js. */
const DossierRoute = ({ route, title }) =>
  route.kind === "milestones" ? (
    <Milestones items={route.items} title={title} />
  ) : (
    <Steps items={route.items} title={title} />
  );

export default DossierRoute;
