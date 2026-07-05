import CountUpMetric from "./CountUpMetric";

function Metrics() {
  return (
    <section className="metrics section-shell" aria-label="Marketplace metrics">
      <CountUpMetric value={12480} label="Listed items" />
      <CountUpMetric value={3200} label="Verified sellers" />
      <CountUpMetric value={86} label="Countries covered" />
      <CountUpMetric value={24} suffix="h" label="Average listing review" />
    </section>
  );
}

export default Metrics;
