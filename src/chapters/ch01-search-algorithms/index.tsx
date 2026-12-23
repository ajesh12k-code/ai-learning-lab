import React, { useState, useEffect, useCallback } from 'react';
import { AlgoType, CellType, runSearch } from './searchEngine';

const ROWS = 15;
const COLS = 23;
const START: [number, number] = [7, 4];
const GOAL: [number, number] = [7, 18];

function buildPreset(type: 'trap' | 'warehouse' | 'random', density = 0.25): CellType[][] {
  const g: CellType[][] = Array.from({ length: ROWS }, () => Array(COLS).fill('empty'));
  if (type === 'trap') {
    for (let r = 3; r <= 11; r++) g[r][12] = 'wall';
    for (let c = 7; c <= 12; c++) { g[3][c] = 'wall'; g[11][c] = 'wall'; }
  } else if (type === 'warehouse') {
    for (const c of [7, 11, 15]) {
      for (let r = 1; r < ROWS - 1; r++) {
        if (r !== 4 && r !== 10) g[r][c] = 'wall';
      }
    }
  } else {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (Math.random() < density) g[r][c] = 'wall';
      }
    }
  }
  g[START[0]][START[1]] = 'start';
  g[GOAL[0]][GOAL[1]] = 'goal';
  return g;
}

export const SearchAlgorithmsChapter: React.FC = () => {
  const [grid, setGrid] = useState<CellType[][]>(() => buildPreset('trap'));
  const [algo, setAlgo] = useState<AlgoType>('astar');
  const [weight, setWeight] = useState<number>(1.0);
  const [density, setDensity] = useState<number>(0.25);
  const [visitedSet, setVisitedSet] = useState<Set<string>>(new Set());
  const [pathSet, setPathSet] = useState<Set<string>>(new Set());
  const [stats, setStats] = useState({ explored: 0, length: 0, found: true });
  const [isDrawing, setIsDrawing] = useState(false);

  const execute = useCallback((currentGrid: CellType[][], selectedAlgo: AlgoType, w: number) => {
    const res = runSearch(currentGrid, START, GOAL, selectedAlgo, w);
    setVisitedSet(new Set(res.visitedOrder.map(([r, c]) => `${r},${c}`)));
    setPathSet(new Set(res.path.map(([r, c]) => `${r},${c}`)));
    setStats({ explored: res.nodesExplored, length: res.pathLength, found: res.path.length > 0 });
  }, []);

  useEffect(() => { execute(grid, algo, weight); }, [grid, algo, weight, execute]);

  const toggleWall = (r: number, c: number) => {
    if ((r === START[0] && c === START[1]) || (r === GOAL[0] && c === GOAL[1])) return;
    setGrid((prev) => prev.map((row, ri) =>
      row.map((cell, ci) => (ri === r && ci === c ? (cell === 'wall' ? 'empty' : 'wall') : cell))
    ));
  };

  const cardStyle: React.CSSProperties = {
    background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16,
  };

  return (
    <div style={{ maxWidth: 960, lineHeight: 1.6 }}>
      <span style={{ background: '#1e293b', color: '#38bdf8', padding: '4px 10px', borderRadius: 6, fontSize: 13 }}>
        Part I: Foundations • Chapter 01
      </span>
      <h1 style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Search Algorithms & Decision Planning</h1>
      <p style={{ color: '#cbd5e1', marginTop: 0 }}>
        Compare how <strong>BFS</strong>, <strong>DFS</strong>, <strong>Greedy Best-First</strong>, and <strong>A*</strong> navigate
        obstacles. Click or drag on the grid to draw walls, or switch presets to see how U-shaped traps fool Greedy search!
      </p>

      {/* Parameter Controls */}
      <div style={{ ...cardStyle, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 16 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Search Algorithm</label>
          <select
            value={algo}
            onChange={(e) => setAlgo(e.target.value as AlgoType)}
            style={{ width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' }}
          >
            <option value="astar">A* Search (f = g + w·h)</option>
            <option value="bfs">Breadth-First Search (BFS)</option>
            <option value="greedy">Greedy Best-First (h only)</option>
            <option value="dfs">Depth-First Search (DFS)</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
            A* Heuristic Weight (w): <strong>{weight.toFixed(1)}</strong>
          </label>
          <input
            type="range" min="0" max="3" step="0.2" value={weight}
            disabled={algo !== 'astar'}
            onChange={(e) => setWeight(parseFloat(e.target.value))}
            style={{ width: '100%' }}
          />
          <div style={{ fontSize: 11, color: '#64748b' }}>0 = Dijkstra | 1.0 = Optimal | &gt;1 = Fast Approx</div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Map Presets</label>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button onClick={() => setGrid(buildPreset('trap'))} style={btnStyle}>U-Trap</button>
            <button onClick={() => setGrid(buildPreset('warehouse'))} style={btnStyle}>Warehouse</button>
            <button onClick={() => setGrid(buildPreset('random', density))} style={btnStyle}>Random</button>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
            Random Wall Density: <strong>{Math.round(density * 100)}%</strong>
          </label>
          <input
            type="range" min="0.05" max="0.40" step="0.05" value={density}
            onChange={(e) => {
              const d = parseFloat(e.target.value);
              setDensity(d);
              setGrid(buildPreset('random', d));
            }}
            style={{ width: '100%' }}
          />
        </div>
      </div>

      {/* Live Telemetry */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 16 }}>
        <div style={cardStyle}>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>Nodes Explored (Compute)</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: '#38bdf8' }}>{stats.explored}</div>
        </div>
        <div style={cardStyle}>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>Final Path Length (Steps)</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: stats.found ? '#4ade80' : '#f87171' }}>
            {stats.found ? stats.length : 'Blocked'}
          </div>
        </div>
        <div style={cardStyle}>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>Optimality Guarantee</div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 6, color: '#f8fafc' }}>
            {algo === 'bfs' || (algo === 'astar' && weight <= 1.0) ? 'Shortest Path Guaranteed' : 'Suboptimal / Heuristic'}
          </div>
        </div>
      </div>

      {/* Interactive Grid */}
      <div
        onMouseLeave={() => setIsDrawing(false)}
        style={{ ...cardStyle, display: 'inline-block', userSelect: 'none', marginBottom: 20 }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${COLS}, 26px)`, gap: 2 }}>
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const k = `${r},${c}`;
              let bg = '#0f172a';
              let label = '';
              if (cell === 'wall') bg = '#475569';
              else if (cell === 'start') { bg = '#22c55e'; label = 'S'; }
              else if (cell === 'goal') { bg = '#ef4444'; label = 'G'; }
              else if (pathSet.has(k)) bg = '#facc15';
              else if (visitedSet.has(k)) bg = '#0284c7';

              return (
                <div
                  key={k}
                  onMouseDown={() => { setIsDrawing(true); toggleWall(r, c); }}
                  onMouseEnter={() => { if (isDrawing) toggleWall(r, c); }}
                  onMouseUp={() => setIsDrawing(false)}
                  style={{
                    width: 26, height: 26, background: bg, borderRadius: 4,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontWeight: 700, color: '#0f172a', cursor: 'pointer',
                  }}
                >
                  {label}
                </div>
              );
            })
          )}
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#94a3b8', marginTop: 12 }}>
          <span><strong style={{ color: '#22c55e' }}>■ S</strong> Start</span>
          <span><strong style={{ color: '#ef4444' }}>■ G</strong> Goal</span>
          <span><strong style={{ color: '#475569' }}>■</strong> Wall (Click/Drag)</span>
          <span><strong style={{ color: '#0284c7' }}>■</strong> Explored Frontier</span>
          <span><strong style={{ color: '#facc15' }}>■</strong> Chosen Path</span>
        </div>
      </div>

      {/* Real-World Connections */}
      <div style={cardStyle}>
        <h3 style={{ marginTop: 0, color: '#38bdf8' }}>Why This Matters in Modern AI & Robotics</h3>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, marginBottom: 0 }}>
          <li><strong>Mobile Robotics (ROS 2 Nav2):</strong> Warehouse robots run A* on occupancy grids to compute collision-free global paths before executing local motor controls.</li>
          <li><strong>LLM Reasoning (Tree-of-Thoughts):</strong> Advanced reasoning agents treat each thought step as a graph node—using BFS/A* with a verifier score to backtrack out of dead-end hallucinations.</li>
        </ul>
      </div>
    </div>
  );
};

const btnStyle: React.CSSProperties = {
  background: '#0f172a', color: '#e2e8f0', border: '1px solid #475569',
  borderRadius: 6, padding: '6px 10px', fontSize: 12, cursor: 'pointer',
};
