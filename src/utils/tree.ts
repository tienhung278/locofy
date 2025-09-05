import { UINode } from '../types';

export const cloneNode = (node: UINode): UINode => ({
  ...node,
  styles: node.styles ? { ...node.styles } : undefined,
  children: node.children.map(cloneNode),
});

export const findNodeById = (node: UINode, id: string): UINode | null => {
  if (node.id === id) return node;
  for (const child of node.children) {
    const found = findNodeById(child, id);
    if (found) return found;
  }
  return null;
};

export const updateNodeById = (
  node: UINode,
  id: string,
  updater: (n: UINode) => UINode
): UINode => {
  if (node.id === id) {
    return updater({
      ...node,
      styles: node.styles ? { ...node.styles } : undefined,
      children: node.children.map(cloneNode),
    });
  }
  let changed = false;
  const newChildren = node.children.map((child) => {
    const updated = updateNodeById(child, id, updater);
    if (updated !== child) changed = true;
    return updated;
  });
  if (!changed) return node;
  return { ...node, children: newChildren };
};

export const walkNodes = (node: UINode, fn: (n: UINode) => void) => {
  fn(node);
  node.children.forEach((c) => walkNodes(c, fn));
};
