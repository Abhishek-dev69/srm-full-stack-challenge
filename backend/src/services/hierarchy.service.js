const { getChallengeIdentity } = require("../config/identity");
const {
  addAcceptedEdge,
  buildTreeObject,
  calculateTreeDepth,
  componentHasCycle,
  createGraphState,
  discoverComponents,
  selectComponentRoot,
} = require("../utils/graph");
const { parseEdgeEntry } = require("../utils/validators");

function buildHierarchyResponse(data) {
  const invalidEntries = [];
  const duplicateEdges = [];
  const seenEdges = new Set();
  const duplicateEdgeSet = new Set();
  const childToParent = new Map();
  const graphState = createGraphState();

  for (const rawEntry of data) {
    const parsedEntry = parseEdgeEntry(rawEntry);

    if (!parsedEntry.valid) {
      invalidEntries.push(parsedEntry.normalised);
      continue;
    }

    if (seenEdges.has(parsedEntry.normalised)) {
      if (!duplicateEdgeSet.has(parsedEntry.normalised)) {
        duplicateEdgeSet.add(parsedEntry.normalised);
        duplicateEdges.push(parsedEntry.normalised);
      }

      continue;
    }

    seenEdges.add(parsedEntry.normalised);

    if (childToParent.has(parsedEntry.child)) {
      continue;
    }

    childToParent.set(parsedEntry.child, parsedEntry.parent);
    addAcceptedEdge(graphState, parsedEntry.parent, parsedEntry.child);
  }

  const hierarchies = [];
  let totalTrees = 0;
  let totalCycles = 0;
  let deepestTreeDepth = 0;
  let largestTreeRoot = "";

  for (const componentNodes of discoverComponents(graphState)) {
    const root = selectComponentRoot(componentNodes, graphState.childNodes);

    if (componentHasCycle(componentNodes, graphState.adjacency)) {
      hierarchies.push({
        root,
        tree: {},
        has_cycle: true,
      });
      totalCycles += 1;
      continue;
    }

    const depth = calculateTreeDepth(root, graphState.adjacency);

    hierarchies.push({
      root,
      tree: buildTreeObject(root, graphState.adjacency),
      depth,
    });

    totalTrees += 1;

    if (depth > deepestTreeDepth || (depth === deepestTreeDepth && root < largestTreeRoot)) {
      deepestTreeDepth = depth;
      largestTreeRoot = root;
    }
  }

  return {
    ...getChallengeIdentity(),
    hierarchies,
    invalid_entries: invalidEntries,
    duplicate_edges: duplicateEdges,
    summary: {
      total_trees: totalTrees,
      total_cycles: totalCycles,
      largest_tree_root: largestTreeRoot,
    },
  };
}

module.exports = {
  buildHierarchyResponse,
};

