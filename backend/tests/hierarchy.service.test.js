const { getChallengeIdentity } = require("../src/config/identity");
const { buildHierarchyResponse } = require("../src/services/hierarchy.service");

describe("buildHierarchyResponse", () => {
  it("handles the full integration example without hardcoded output", () => {
    const response = buildHierarchyResponse([
      "A->B",
      "A->C",
      "B->D",
      "C->E",
      "E->F",
      "X->Y",
      "Y->Z",
      "Z->X",
      "P->Q",
      "Q->R",
      "G->H",
      "G->H",
      "G->I",
      "hello",
      "1->2",
      "A->",
    ]);

    expect(response).toEqual({
      ...getChallengeIdentity(),
      hierarchies: [
        {
          root: "A",
          tree: {
            A: {
              B: {
                D: {},
              },
              C: {
                E: {
                  F: {},
                },
              },
            },
          },
          depth: 4,
        },
        {
          root: "X",
          tree: {},
          has_cycle: true,
        },
        {
          root: "P",
          tree: {
            P: {
              Q: {
                R: {},
              },
            },
          },
          depth: 3,
        },
        {
          root: "G",
          tree: {
            G: {
              H: {},
              I: {},
            },
          },
          depth: 2,
        },
      ],
      invalid_entries: ["hello", "1->2", "A->"],
      duplicate_edges: ["G->H"],
      summary: {
        total_trees: 3,
        total_cycles: 1,
        largest_tree_root: "A",
      },
    });
  });

  it("builds a basic tree and depth correctly", () => {
    const response = buildHierarchyResponse(["A->B", "A->C", "B->D"]);

    expect(response.hierarchies).toEqual([
      {
        root: "A",
        tree: {
          A: {
            B: {
              D: {},
            },
            C: {},
          },
        },
        depth: 3,
      },
    ]);
    expect(response.summary).toEqual({
      total_trees: 1,
      total_cycles: 0,
      largest_tree_root: "A",
    });
  });

  it("returns multiple independent trees in deterministic discovery order", () => {
    const response = buildHierarchyResponse(["A->B", "C->D"]);

    expect(response.hierarchies).toEqual([
      {
        root: "A",
        tree: {
          A: {
            B: {},
          },
        },
        depth: 2,
      },
      {
        root: "C",
        tree: {
          C: {
            D: {},
          },
        },
        depth: 2,
      },
    ]);
    expect(response.summary.total_trees).toBe(2);
  });

  it("marks a pure cycle correctly", () => {
    const response = buildHierarchyResponse(["A->B", "B->C", "C->A"]);

    expect(response.hierarchies).toEqual([
      {
        root: "A",
        tree: {},
        has_cycle: true,
      },
    ]);
    expect(response.summary).toEqual({
      total_trees: 0,
      total_cycles: 1,
      largest_tree_root: "",
    });
  });

  it("tracks duplicate edges only once", () => {
    const response = buildHierarchyResponse(["A->B", "A->B", "A->B"]);

    expect(response.duplicate_edges).toEqual(["A->B"]);
    expect(response.hierarchies[0].depth).toBe(2);
  });

  it("records invalid entries in occurrence order", () => {
    const response = buildHierarchyResponse(["hello", "1->2", "AB->C", "A-B", "A->", "", "A->A"]);

    expect(response.invalid_entries).toEqual(["hello", "1->2", "AB->C", "A-B", "A->", "", "A->A"]);
    expect(response.hierarchies).toEqual([]);
    expect(response.summary).toEqual({
      total_trees: 0,
      total_cycles: 0,
      largest_tree_root: "",
    });
  });

  it("accepts surrounding whitespace while keeping valid tree structure", () => {
    const response = buildHierarchyResponse([" A->B ", " B->C "]);

    expect(response.invalid_entries).toEqual([]);
    expect(response.hierarchies[0]).toEqual({
      root: "A",
      tree: {
        A: {
          B: {
            C: {},
          },
        },
      },
      depth: 3,
    });
  });

  it("applies the first-parent-wins rule silently", () => {
    const response = buildHierarchyResponse(["A->D", "B->D", "B->E"]);

    expect(response.invalid_entries).toEqual([]);
    expect(response.duplicate_edges).toEqual([]);
    expect(response.hierarchies).toEqual([
      {
        root: "A",
        tree: {
          A: {
            D: {},
          },
        },
        depth: 2,
      },
      {
        root: "B",
        tree: {
          B: {
            E: {},
          },
        },
        depth: 2,
      },
    ]);
  });

  it("uses the lexicographically smaller root when largest tree depth ties", () => {
    const response = buildHierarchyResponse(["B->C", "A->D"]);

    expect(response.summary.largest_tree_root).toBe("A");
  });

  it("handles a cycle plus a valid tree in separate components", () => {
    const response = buildHierarchyResponse(["A->B", "B->A", "C->D"]);

    expect(response.hierarchies).toEqual([
      {
        root: "A",
        tree: {},
        has_cycle: true,
      },
      {
        root: "C",
        tree: {
          C: {
            D: {},
          },
        },
        depth: 2,
      },
    ]);
    expect(response.summary).toEqual({
      total_trees: 1,
      total_cycles: 1,
      largest_tree_root: "C",
    });
  });

  it("chooses the lexicographically smallest node when a cyclic component has no root", () => {
    const response = buildHierarchyResponse(["Z->X", "X->Y", "Y->Z"]);

    expect(response.hierarchies).toEqual([
      {
        root: "X",
        tree: {},
        has_cycle: true,
      },
    ]);
  });
});
