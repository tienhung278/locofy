import React, { useMemo, useState } from 'react';
import { UINode } from '../types';
import './CSSInspector.css';

type Props = {
  node: UINode | null;
  onChange: (updater: (n: UINode) => UINode) => void;
};

const CSSInspector: React.FC<Props> = ({ node, onChange }) => {
  const [newKey, setNewKey] = useState('');
  const [newVal, setNewVal] = useState('');

  const coreKeys = useMemo(() => {
    return ['display', 'background', 'color', 'border'];
  }, []);

  if (!node || node.id === 'root') {
    return <div>Select a node to inspect its styles.</div>;
  }

  const handleCoreChange = (key: 'display' | 'background' | 'color' | 'border', value: string) => {
    onChange((n) => ({ ...n, [key]: value }));
  };

  const handleTextChange = (value: string) => {
    onChange((n) => ({ ...n, text: value }));
  };

  const handleGeomChange = (key: 'x' | 'y' | 'width' | 'height', value: number) => {
    onChange((n) => ({ ...n, [key]: value } as UINode));
  };

  const stylePairs = Object.entries(node.styles || {});

  const updateStyleKey = (key: string, value: string) => {
    onChange((n) => ({ ...n, styles: { ...(n.styles || {}), [key]: value } }));
  };

  const removeStyleKey = (key: string) => {
    onChange((n) => {
      const next = { ...(n.styles || {}) };
      delete next[key];
      return { ...n, styles: next };
    });
  };

  const addNewPair = () => {
    if (!newKey.trim()) return;
    updateStyleKey(newKey.trim(), newVal);
    setNewKey('');
    setNewVal('');
  };

  return (
    <div>
      <div className="inspector-title">CSS Inspector</div>

      <div className="section">
        <div className="section-title">Content</div>
        {(node.type === 'Div' || node.type === 'Button' || node.type === 'Input') && (
          <div className="row">
            <div className="label">text</div>
            <input
              value={node.text || ''}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder={node.type === 'Input' ? 'placeholder' : 'text'}
              className="input-flex"
            />
          </div>
        )}
      </div>

      <div className="section">
        <div className="section-title">Layout</div>
        <div className="row">
          <div className="label">x</div>
          <input type="number" value={node.x} onChange={(e) => handleGeomChange('x', Number(e.target.value))} />
        </div>
        <div className="row">
          <div className="label">y</div>
          <input type="number" value={node.y} onChange={(e) => handleGeomChange('y', Number(e.target.value))} />
        </div>
        <div className="row">
          <div className="label">width</div>
          <input type="number" value={node.width} onChange={(e) => handleGeomChange('width', Number(e.target.value))} />
        </div>
        <div className="row">
          <div className="label">height</div>
          <input type="number" value={node.height} onChange={(e) => handleGeomChange('height', Number(e.target.value))} />
        </div>
      </div>

      <div className="section">
        <div className="section-title">Core CSS</div>
        {coreKeys.map((k) => (
          <div key={k} className="row">
            <div className="label">{k}</div>
            <input
              value={(node as any)[k] || ''}
              onChange={(e) => handleCoreChange(k as any, e.target.value)}
              placeholder={k}
              className="input-flex"
            />
          </div>
        ))}
      </div>

      <div className="section">
        <div className="section-title">Styles</div>
        {stylePairs.length === 0 && <div className="no-styles">No extra styles</div>}
        {stylePairs.map(([k, v]) => (
          <div key={k} className="row stretch">
            <input value={k} readOnly className="input-key" />
            <input value={v} onChange={(e) => updateStyleKey(k, e.target.value)} className="input-flex" />
            <button onClick={() => removeStyleKey(k)} aria-label={`Remove ${k}`}>x</button>
          </div>
        ))}
        <div className="row stretch mt-8">
          <input value={newKey} onChange={(e) => setNewKey(e.target.value)} placeholder="property" className="input-small" />
          <input value={newVal} onChange={(e) => setNewVal(e.target.value)} placeholder="value" className="input-flex" />
          <button onClick={addNewPair}>+</button>
        </div>
      </div>
    </div>
  );
};

export default CSSInspector;
