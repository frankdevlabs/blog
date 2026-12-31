/* The box "In het kort" above an article or a dossier. The points come from the Sanity field
   `keyPoints`. */
const KeyPoints = ({ points }: { points?: (string | null)[] | null }) => {
  const filled = (points || []).filter(Boolean);
  if (filled.length === 0) return null;
  return (
    <section className="key-points" aria-labelledby="in-het-kort">
      <h2 id="in-het-kort">In het kort</h2>
      <ol>
        {filled.map((point, index) => (
          <li key={point}>
            <span className="key-points-number" aria-hidden="true">
              {index + 1}
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default KeyPoints;
