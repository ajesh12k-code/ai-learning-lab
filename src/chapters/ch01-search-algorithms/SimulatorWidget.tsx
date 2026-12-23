import React, { useState, useEffect, useCallback } from 'react';
import { AlgoType, CellType, runSearch } from './searchEngine';
import { ALGO_GUIDES } from './data';
import { GridCanvas } from './GridCanvas';

const ROWS = 15, COLS = 23, START: [number, number] = [7, 4], GOAL: [number, number] = [7, 18];

function buildPreset(type: 'trap' | 'warehouse' | 'random', density = 0.25): CellType[][] {
  const g: CellType[][] = Array.from({ length: ROWS }, () => Array(COLS).fill('empty'));
  if (type === 'trap') {
    for (let r = 3; r <= 11; r++) g[r][12] = 'wall';
    for (let c = 7; c <= 12; c++) { g[3][c] = 'wall'; g[11][c] = 'wall'; }
  } else if (type === 'warehouse') {
    for (const c of [7, 11, 15]) for (let r = 1; r < ROWS - 1; r++) if (r !== 4 && r !== 10) g[r][c] = 'wall';
  } else {
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (Math.random() < density) g[r][c] = 'wall';
  }
  g[START[0]][START[1]] = 'start'; g[GOAL[0]][GOAL[1]] = 'goal';
  return g;
}

export const SimulatorWidget: React.FC<{ algo: AlgoType; onAlgoChange: (a: AlgoType) => void }> = ({ algo, onAlgoChange }) => {
  const [grid, setGrid] = useState<CellType[][]>(() => buildPreset('trap'));
  const [weight, setWeight] = useState(1.0);
  const [density, setDensity] = useState(0.25);
  const [visitedSet, setVisitedSet] = useState<Set<string>>(new Set());
  const [pathSet, setPathSet] = useState<Set<string>>(new Set());
  const [stats, setStats] = useState({ explored: 0, length: 0, found: true });

  const execute = useCallback((g: CellType[][], a: AlgoType, w: number) => {
    const res = runSearch(g, START, GOAL, a, w);
    setVisitedSet(new Set(res.visitedOrder.map(([r, c]) => `${r},${c}`)));
    setPathSet(new Set(res.path.map(([r, c]) => `${r},${c}`)));
    setStats({ explored: res.nodesExplored, length: res.pathLength, found: res.path.length > 0 });
  }, []);

  useEffect(() => { execute(grid, algo, weight); }, [grid, algo, weight, execute]);

  const toggleWall = (r: number, c: number) => {
    if ((r === START[0] && c === START[1]) || (r === GOAL[0] && c === GOAL[1])) return;
    setGrid((prev) => prev.map((row, ri) => row.map((cell, ci) => (ri === r && ci === c ? (cell === 'wall' ? 'empty' : 'wall') : cell))));
  };

  const guide = ALGO_GUIDES.find((g) => g.id === algo)!;
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const btn: React.CSSProperties = { background: '#0f172a', color: '#e2e8f0', border: '1px solid #475569', borderRadius: 6, padding: '6px 10px', fontSize: 12, cursor: 'pointer' };

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Parameter Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Algorithm</label>
          <select value={algo} onChange={(e) => onAlgoChange(e.target.value as AlgoType)} style={{ width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' }}>
            <option value="astar">A* Search (f = g + w·h)</option>
            <option value="bfs">Breadth-First Search (BFS)</option>
            <option value="greedy">Greedy Best-First (h only)</option>
            <option value="dfs">Depth-First Search (DFS)</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>A* Heuristic Weight (w): <strong>{weight.toFixed(1)}</strong></label>
          <input type="range" min="0" max="3" step="0.2" value={weight} disabled={algo !== 'astar'} onChange={(e) => setWeight(parseFloat(e.target.value))} style={{ width: '100%' }} />
          <div style={{ fontSize: 11, color: '#94a3b8' }}>0 = Dijkstra | 1.0 = Optimal | Above 1 = Fast</div>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Map Presets</label>
          <div style={{ display: 'flex', gap: 6 }}>
            <button onClick={() => setGrid(buildPreset('trap'))} style={btn}>U-Trap</button>
            <button onClick={() => setGrid(buildPreset('warehouse'))} style={btn}>Warehouse</button>
            <button onClick={() => setGrid(buildPreset('random', density))} style={btn}>Random</button>
          </div>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Wall Density: <strong>{Math.round(density * 100)}%</strong></label>
          <input type="range" min="0.05" max="0.40" step="0.05" value={density} onChange={(e) => { const d = parseFloat(e.target.value); setDensity(d); setGrid(buildPreset('random', d)); }} style={{ width: '100%' }} />
        </div>
      </div>
      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: '10px 14px', borderRadius: 6, marginBottom: 12, fontSize: 14 }}>
        <strong style={{ color: '#38bdf8' }}>Active Mode ({guide.name}):</strong> <span style={{ color: '#cbd5e1' }}>{guide.tradeoff}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 14 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Nodes Explored</div><div style={{ fontSize: 22, fontWeight: 700, color: '#38bdf8' }}>{stats.explored}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Path Length</div><div style={{ fontSize: 22, fontWeight: 700, color: stats.found ? '#4ade80' : '#f87171' }}>{stats.found ? stats.length : 'Blocked'}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Guarantee</div><div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{algo === 'bfs' || (algo === 'astar' && weight <= 1.0) ? 'Shortest Path' : 'Heuristic / Approx'}</div></div>
      </div>
      <GridCanvas grid={grid} visitedSet={visitedSet} pathSet={pathSet} onToggleWall={toggleWall} />
    </section>
  );
};
