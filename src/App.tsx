import React, { useMemo, useState } from 'react';
import './App.css';
import { UINode } from './types';
import { mockRoot } from './mockNodes';
import TreeView from './components/TreeView';
import PreviewCanvas from './components/PreviewCanvas';
import CSSInspector from './components/CSSInspector';
import { findNodeById, updateNodeById } from './utils/tree';
import { groupComponents } from './utils/componentGrouper';

function App() {
  const [root, setRoot] = useState<UINode>(mockRoot);
  const [selectedId, setSelectedId] = useState<string | null>('root');
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['root']));

  const componentMap = useMemo(() => groupComponents(root), [root]);

  const handleToggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
  };

  const selectedNode = useMemo(() => {
    if (!selectedId) return null;
    return findNodeById(root, selectedId);
  }, [root, selectedId]);

  const handleInspectorChange = (updater: (n: UINode) => UINode) => {
    if (!selectedId) return;
    setRoot((prev) => updateNodeById(prev, selectedId, updater));
  };

  return (
    <div className="app">
      <div className="sidebar">
        {root && (
          <TreeView
            root={root}
            expanded={expanded}
            onToggle={handleToggle}
            selectedId={selectedId}
            onSelect={handleSelect}
            componentMap={componentMap}
          />
        )}
      </div>
      <div className="main">
        {root && (
          <PreviewCanvas root={root} selectedId={selectedId} onSelect={handleSelect} />
        )}
      </div>
      <div className="inspector">
        <CSSInspector node={selectedNode || null} onChange={handleInspectorChange} />
      </div>
    </div>
  );
}

export default App;
