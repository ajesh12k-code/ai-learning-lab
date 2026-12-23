import React, { useState } from 'react';
import { CellType } from './searchEngine';

interface Props {
  grid: CellType[][];
  visitedSet: Set<string>;
  pathSet: Set<string>;
  onToggleWall: (r: number, c: number) => void;
}

export const GridCanvas: React.FC<Props> = ({ grid, visitedSet, pathSet, onToggleWall }) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const cols = grid[0].length;

  return (
    <div
      onMouseLeave={() => setIsDrawing(false)}
      style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, display: 'inline-block', userSelect: 'none' }}
    >
      <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>
        Click or drag anywhere on the grid to add or remove walls:
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 26px)`, gap: 2 }}>
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const k = `${r},${c}`;
            const bg = cell === 'wall' ? '#475569' : cell === 'start' ? '#22c55e' : cell === 'goal' ? '#ef4444' : pathSet.has(k) ? '#facc15' : visitedSet.has(k) ? '#0284c7' : '#0f172a';
            const label = cell === 'start' ? 'S' : cell === 'goal' ? 'G' : '';
            return (
              <div
                key={k}
                onMouseDown={() => { setIsDrawing(true); onToggleWall(r, c); }}
                onMouseEnter={() => { if (isDrawing) onToggleWall(r, c); }}
                onMouseUp={() => setIsDrawing(false)}
                style={{ width: 26, height: 26, background: bg, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#0f172a', cursor: 'pointer' }}
              >
                {label}
              </div>
            );
          })
        )}
      </div>
      <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#94a3b8', marginTop: 12, flexWrap: 'wrap' }}>
        <span><strong style={{ color: '#22c55e' }}>■ S</strong> Start</span>
        <span><strong style={{ color: '#ef4444' }}>■ G</strong> Goal</span>
        <span><strong style={{ color: '#475569' }}>■</strong> Wall</span>
        <span><strong style={{ color: '#0284c7' }}>■</strong> Explored</span>
        <span><strong style={{ color: '#facc15' }}>■</strong> Chosen Path</span>
      </div>
    </div>
  );
};
