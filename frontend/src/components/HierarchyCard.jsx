import TreeView from "./TreeView";

function HierarchyCard({ hierarchy, index }) {
  const isCycle = Boolean(hierarchy.has_cycle);

  return (
    <article className={`hierarchy-card ${isCycle ? "hierarchy-card-cycle" : ""}`}>
      <div className="hierarchy-header">
        <div>
          <p className="section-label">Hierarchy {index + 1}</p>
          <h3>Root: {hierarchy.root}</h3>
        </div>
        <div className={`status-chip ${isCycle ? "status-chip-cycle" : "status-chip-tree"}`}>
          {isCycle ? "Cycle detected" : `Depth ${hierarchy.depth}`}
        </div>
      </div>

      {isCycle ? (
        <div className="cycle-state">
          <p>This component contains a directed cycle, so the tree payload is intentionally empty.</p>
        </div>
      ) : (
        <TreeView tree={hierarchy.tree} />
      )}
    </article>
  );
}

export default HierarchyCard;

