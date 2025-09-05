import { UINode } from '../types';
import { walkNodes } from './tree';

const nodeSignature = (n: UINode): string => {
  const childSig = n.children
    .map((c) => c.type)
    .sort()
    .join(',');
  const shallowStyles = {
    type: n.type,
    width: n.width,
    height: n.height,
    background: n.background || '',
    color: n.color || '',
    border: n.border || '',
    display: n.display || '',
    text: n.text || '',
  } as const;
  const extra = n.styles
    ? Object.keys(n.styles)
        .sort()
        .map((k) => `${k}:${n.styles![k]}`)
        .join(';')
    : '';
  return JSON.stringify(shallowStyles) + `|children:${childSig}|extra:${extra}`;
};

export const groupComponents = (root: UINode) => {
  const map = new Map<string, string[]>(); // signature -> nodeIds
  walkNodes(root, (n) => {
    const sig = nodeSignature(n);
    const arr = map.get(sig) || [];
    arr.push(n.id);
    map.set(sig, arr);
  });
  // Assign C1, C2, ... for groups that have at least 2 nodes (potential component reuse)
  const idToComponent: Record<string, string> = {};
  let idx = 1;
  for (const ids of Array.from(map.values())) {
    if (ids.length >= 2) {
      const label = `C${idx++}`;
      ids.forEach((id) => (idToComponent[id] = label));
    }
  }
  return idToComponent;
};
