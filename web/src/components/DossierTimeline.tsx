import ExternalLink from "./ExternalLink";

type Link = { _key?: string; title: string; href: string };
export type Moment = { key: string; label: string; text?: string; links?: Link[] };

const TimelineItem = ({
  kind,
  label,
  text,
  links = [],
}: Omit<Moment, "key"> & { kind: "past" | "now" | "future" }) => (
  <li className={`timeline-item timeline-${kind}`}>
    <span aria-hidden="true" className="timeline-dot" />
    <p className="timeline-label">{label}</p>
    {text && <p className="timeline-text">{text}</p>}
    {links.length > 0 && (
      <ul className="timeline-links">
        {links.map((link) => (
          <li key={link._key || link.href}>
            <ExternalLink href={link.href}>{link.title}</ExternalLink>
          </li>
        ))}
      </ul>
    )}
  </li>
);

/* `today` is the date on which the website was built: that date decides what is over. */
const DossierTimeline = ({
  past,
  future,
  today,
}: {
  past: Moment[];
  future: Moment[];
  today: string;
}) => (
  <ol className="timeline">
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
