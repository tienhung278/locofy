import React, { useMemo } from 'react';
import { UINode } from '../types';
import { walkNodes } from '../utils/tree';
import './PreviewCanvas.css';

type Props = {
  root: UINode;
  selectedId: string | null;
  onSelect: (id: string) => void;
};

const flatten = (root: UINode): UINode[] => {
  const arr: UINode[] = [];
  walkNodes(root, (n) => arr.push(n));
  return arr;
};

const applyNodeStyles = (n: UINode): React.CSSProperties => {
  const style: React.CSSProperties = {
    position: 'absolute',
    left: n.x,
    top: n.y,
    width: n.width,
    height: n.height,
    background: n.background,
    color: n.color,
    border: n.border,
    display: n.display as any,
    boxSizing: 'border-box',
    overflow: 'hidden',
    ...(n.styles as any),
  };
  return style;
};

const NodePreview: React.FC<{
  node: UINode;
  selected: boolean;
  onSelect: (id: string) => void;
}> = ({ node, selected, onSelect }) => {
  if (node.id === 'root') return null;

  const baseClass = `node${selected ? ' selected' : ''}`;
  const baseStyle: React.CSSProperties = applyNodeStyles(node);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(node.id);
  };

  switch (node.type) {
    case 'Div':
      return (
        <div className={baseClass} style={baseStyle} onClick={handleClick}>
          {node.text}
        </div>
      );
    case 'Button':
      return (
        <button
          className={`${baseClass} node-button`}
          onClick={handleClick}
          style={{ ...baseStyle, border: node.border }}
        >
          {node.text || 'Button'}
        </button>
      );
    case 'Input':
      return (
        <input
          className={`${baseClass} node-input`}
          onClick={handleClick}
          placeholder={node.text}
          style={{ ...baseStyle, border: node.border }}
        />
      );
    case 'Image':
      return (
        <div
          className={`${baseClass} node-image`}
          onClick={handleClick}
          role="img"
          aria-label={node.text || node.name}
          style={baseStyle}
        />
      );
    default:
      return <div className={baseClass} style={baseStyle} onClick={handleClick} />;
  }
};

const PreviewCanvas: React.FC<Props> = ({ root, selectedId, onSelect }) => {
  const nodes = useMemo(() => flatten(root), [root]);
  return (
    <div
      className="canvas"
      style={{
        width: root.width,
        height: root.height,
        background: root.background || '#fafafa',
      }}
      onClick={() => onSelect('root')}
    >
      {nodes.map((n) => (
        <NodePreview key={n.id} node={n} selected={selectedId === n.id} onSelect={onSelect} />
      ))}
    </div>
  );
};

export default PreviewCanvas;
