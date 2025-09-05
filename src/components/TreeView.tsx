import React from 'react';
import { UINode, ComponentMap } from '../types';
import './TreeView.css';

type Props = {
  root: UINode;
  expanded: Set<string>;
  onToggle: (id: string) => void;
  selectedId: string | null;
  onSelect: (id: string) => void;
  componentMap: ComponentMap;
};

const TreeItem: React.FC<{
  node: UINode;
  level: number;
  expanded: Set<string>;
  onToggle: (id: string) => void;
  selectedId: string | null;
  onSelect: (id: string) => void;
  componentMap: ComponentMap;
}> = ({ node, level, expanded, onToggle, selectedId, onSelect, componentMap }) => {
  const hasChildren = node.children.length > 0;
  const isOpen = expanded.has(node.id);
  const isSelected = selectedId === node.id;
  const compLabel = componentMap[node.id];
  const indentPx = Math.min(level * 12, 120);
  const indentClass = `pl-${indentPx}` as const;
  return (
    <div className={indentClass}>
      <div
        onClick={() => onSelect(node.id)}
        className={`tree-item${isSelected ? ' selected' : ''}`}
      >
        {hasChildren ? (
          <span
            onClick={(e) => {
              e.stopPropagation();
              onToggle(node.id);
            }}
            className="tree-toggle"
            aria-label={isOpen ? 'Collapse' : 'Expand'}
            title={isOpen ? 'Collapse' : 'Expand'}
          >
            {isOpen ? '▾' : '▸'}
          </span>
        ) : (
          <span className="tree-toggle placeholder" />
        )}
        <span className="tree-name">{node.name}</span>
        <span className="tree-type">({node.type})</span>
        {compLabel && (
          <span
            className="tree-badge"
            title={`Component group ${compLabel}`}
          >
            {compLabel}
          </span>
        )}
      </div>
      {hasChildren && isOpen && (
        <div>
          {node.children.map((child) => (
            <TreeItem
              key={child.id}
              node={child}
              level={level + 1}
              expanded={expanded}
              onToggle={onToggle}
              selectedId={selectedId}
              onSelect={onSelect}
              componentMap={componentMap}
            />)
          )}
        </div>
      )}
    </div>
  );
};

const TreeView: React.FC<Props> = ({ root, expanded, onToggle, selectedId, onSelect, componentMap }) => {
  return (
    <div className="tree">
      <div className="tree-title">Layers</div>
      <TreeItem
        node={root}
        level={0}
        expanded={expanded}
        onToggle={onToggle}
        selectedId={selectedId}
        onSelect={onSelect}
        componentMap={componentMap}
      />
    </div>
  );
};

export default TreeView;
