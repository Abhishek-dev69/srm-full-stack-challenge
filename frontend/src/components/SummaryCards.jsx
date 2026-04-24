function SummaryCards({ summary }) {
  if (!summary) {
    return null;
  }

  const cards = [
    {
      label: "Valid Trees",
      value: summary.total_trees,
      tone: "success",
    },
    {
      label: "Cyclic Components",
      value: summary.total_cycles,
      tone: "warning",
    },
    {
      label: "Largest Tree Root",
      value: summary.largest_tree_root || "None",
      tone: "neutral",
    },
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => (
        <article key={card.label} className={`summary-card summary-card-${card.tone}`}>
          <span>{card.label}</span>
          <strong>{card.value}</strong>
        </article>
      ))}
    </section>
  );
}

export default SummaryCards;

