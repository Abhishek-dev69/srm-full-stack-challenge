function ensureMapArray(map, key) {
  if (!map.has(key)) {
    map.set(key, []);
  }

  return map.get(key);
}

function createGraphState() {
  return {
    adjacency: new Map(),
    undirectedAdjacency: new Map(),
    allNodes: new Set(),
    childNodes: new Set(),
    acceptedEdges: [],
  };
}

function addAcceptedEdge(graphState, parent, child) {
  ensureMapArray(graphState.adjacency, parent).push(child);
  ensureMapArray(graphState.adjacency, child);

  ensureMapArray(graphState.undirectedAdjacency, parent).push(child);
  ensureMapArray(graphState.undirectedAdjacency, child).push(parent);

  graphState.allNodes.add(parent);
  graphState.allNodes.add(child);
  graphState.childNodes.add(child);
  graphState.acceptedEdges.push({ parent, child });
}

function discoverComponents(graphState) {
  const visited = new Set();
  const components = [];

  const walkComponent = (startNode) => {
    const queue = [startNode];
    const nodes = [];
    let index = 0;

    visited.add(startNode);

    while (index < queue.length) {
      const node = queue[index];
      index += 1;
      nodes.push(node);

      for (const neighbour of graphState.undirectedAdjacency.get(node) || []) {
        if (!visited.has(neighbour)) {
          visited.add(neighbour);
          queue.push(neighbour);
        }
      }
    }

    components.push(nodes);
  };

  for (const edge of graphState.acceptedEdges) {
    if (!visited.has(edge.parent)) {
      walkComponent(edge.parent);
    }
  }

  for (const node of graphState.allNodes) {
    if (!visited.has(node)) {
      walkComponent(node);
    }
  }

  return components;
}

function selectComponentRoot(componentNodes, childNodes) {
  const rootCandidates = componentNodes.filter((node) => !childNodes.has(node)).sort();

  if (rootCandidates.length > 0) {
    return rootCandidates[0];
  }

  return [...componentNodes].sort()[0] || "";
}

function componentHasCycle(componentNodes, adjacency) {
  const nodeSet = new Set(componentNodes);
  const visitState = new Map(componentNodes.map((node) => [node, 0]));

  const depthFirstSearch = (node) => {
    visitState.set(node, 1);

    for (const child of adjacency.get(node) || []) {
      if (!nodeSet.has(child)) {
        continue;
      }

      const childState = visitState.get(child) || 0;

      if (childState === 1) {
        return true;
      }

      if (childState === 0 && depthFirstSearch(child)) {
        return true;
      }
    }

    visitState.set(node, 2);
    return false;
  };

  for (const node of componentNodes) {
    if ((visitState.get(node) || 0) === 0 && depthFirstSearch(node)) {
      return true;
    }
  }

  return false;
}

function buildTreeObject(root, adjacency) {
  const visited = new Set();

  const buildBranch = (node) => {
    if (visited.has(node)) {
      return {};
    }

    visited.add(node);

    const branch = {};

    for (const child of adjacency.get(node) || []) {
      branch[child] = buildBranch(child);
    }

    return branch;
  };

  return {
    [root]: buildBranch(root),
  };
}

function calculateTreeDepth(root, adjacency) {
  const visited = new Set();

  const walkDepth = (node) => {
    if (visited.has(node)) {
      return 0;
    }

    visited.add(node);

    const children = adjacency.get(node) || [];

    if (children.length === 0) {
      return 1;
    }

    let deepestBranch = 0;

    for (const child of children) {
      deepestBranch = Math.max(deepestBranch, walkDepth(child));
    }

    return deepestBranch + 1;
  };

  return walkDepth(root);
}

module.exports = {
  createGraphState,
  addAcceptedEdge,
  discoverComponents,
  selectComponentRoot,
  componentHasCycle,
  buildTreeObject,
  calculateTreeDepth,
};

