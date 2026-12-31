/* A proposal goes through six steps. A law shows the dates on which its parts start to apply. */
const STATES = {
  steps: { done: "Klaar", busy: "Bezig", open: "Nog niet begonnen" },
  milestones: { done: "Al ingegaan", open: "Gaat later in" },
} as const;

type Kind = keyof typeof STATES;
type Step = { key: string; title: string; state: "done" | "busy" | "open" };
type Milestone = {
  key: string;
  label: string;
  text: string;
  state: "done" | "open";
  isNext: boolean;
};
export type Route = { kind: "steps"; items: Step[] } | { kind: "milestones"; items: Milestone[] };

const Bar = ({ state }: { state: string }) => (
  <span aria-hidden="true" className={`route-bar route-bar-${state}`} />
);

export const DossierRouteLegend = ({ kind }: { kind: Kind }) => (
  <div className="meta route-legend">
    {Object.entries(STATES[kind]).map(([state, label]) => (
      <span key={state}>
        <span className="route-legend-bar">
          <Bar state={state} />
        </span>
        {label}
      </span>
    ))}
  </div>
);

/* Shows how far a proposal is. On small screens there is no room for the names of all steps, so
   there only the current step is written out below the bar. */
const Steps = ({ items, title }: { items: Step[]; title: string }) => {
  const current = items.findIndex(({ state }) => state === "busy");
  return (
    <>
      <ol className="route-steps" aria-label={`Stappen van de ${title}`}>
        {items.map((step, index) => (
          <li key={step.key} aria-current={index === current ? "step" : undefined}>
            <Bar state={step.state} />
            <span className={`route-step-name route-step-${step.state}`}>
              {step.title}
              <span className="visually-hidden">{`: ${STATES.steps[step.state].toLowerCase()}`}</span>
            </span>
          </li>
        ))}
      </ol>
      {current >= 0 && (
        <p className="route-current" aria-hidden="true">
          {`Stap ${current + 1} van ${items.length}: ${items[current].title[0].toLowerCase()}${items[
            current
          ].title.slice(1)}`}
        </p>
      )}
    </>
  );
};

/* Shows when which part of a law applies. The dates are moments from the timeline of the dossier. */
const Milestones = ({ items, title }: { items: Milestone[]; title: string }) => (
  <ol className="route-milestones" aria-label={`Wanneer geldt wat van de ${title}`}>
    {items.map((item) => (
      <li key={item.key} aria-current={item.isNext ? "step" : undefined}>
        <Bar state={item.state} />
        <p className="route-milestone-date">
          {item.label}
          <span className="visually-hidden">{`: ${STATES.milestones[item.state].toLowerCase()}`}</span>
        </p>
        <p className="route-milestone-text">{item.text}</p>
      </li>
    ))}
  </ol>
);

/* `route` comes from `getRoute` in src/lib/dossiers.js. */
const DossierRoute = ({ route, title }: { route: Route; title: string }) =>
  route.kind === "milestones" ? (
    <Milestones items={route.items} title={title} />
  ) : (
    <Steps items={route.items} title={title} />
  );

export default DossierRoute;
