function TreeNode({ nodeKey, branch }) {
  const children = Object.entries(branch || {});

  return (
    <li className="tree-node">
      <div className="tree-node-label">{nodeKey}</div>
      {children.length > 0 ? (
        <ul className="tree-branch">
          {children.map(([childKey, childBranch]) => (
            <TreeNode key={`${nodeKey}-${childKey}`} nodeKey={childKey} branch={childBranch} />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function TreeView({ tree }) {
  const roots = Object.entries(tree || {});

  if (roots.length === 0) {
    return <p className="muted-text">No tree structure available for this component.</p>;
  }

  return (
    <ul className="tree-root">
      {roots.map(([nodeKey, branch]) => (
        <TreeNode key={nodeKey} nodeKey={nodeKey} branch={branch} />
      ))}
    </ul>
  );
}

export default TreeView;

