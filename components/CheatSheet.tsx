'use client';

import { useState } from 'react';
import { ITEMS, COMP_ORDER } from '@/lib/items';
import HexIcon from './HexIcon';

export default function CheatSheet() {
  const [hideEmblems, setHideEmblems] = useState(false);

  const items = ITEMS.filter((i) => !hideEmblems || !i.e);
  const groups: Record<string, typeof items> = {};
  items.forEach((it) => {
    if (!groups[it.c1]) groups[it.c1] = [];
    groups[it.c1].push(it);
  });

  return (
    <div>
      <div className="sheet-header">
        <label className="toggle">
          <input
            type="checkbox"
            checked={hideEmblems}
            onChange={(e) => setHideEmblems(e.target.checked)}
          />
          <div className="toggle-track">
            <div className="toggle-thumb" />
          </div>
          <span className="toggle-label" style={{ marginLeft: '0.5rem' }}>
            Hide emblems
          </span>
        </label>
        <span className="sheet-count">{items.length} items</span>
      </div>

      {COMP_ORDER.filter((k) => groups[k]).map((k) => (
        <div key={k} className="sheet-section">
          <div className="sheet-title">
            <HexIcon name={k} size="sm" />
            {k}
          </div>
          <div className="sheet-grid">
            {groups[k].map((it) => (
              <div key={it.name} className="sheet-row">
                <HexIcon name={it.c1} size="sm" />
                <span className="sheet-plus">+</span>
                <HexIcon name={it.c2} size="sm" />
                <span className="sheet-arrow">→</span>
                <HexIcon name={it.name} size="sm" />
                <span className="sheet-result">
                  {it.name}
                  {it.e && <span className="emblem-tag">emblem</span>}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
