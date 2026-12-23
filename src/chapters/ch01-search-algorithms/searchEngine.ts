export type CellType = 'empty' | 'wall' | 'start' | 'goal';
export type AlgoType = 'bfs' | 'dfs' | 'greedy' | 'astar';

export interface SearchOutput {
  visitedOrder: [number, number][];
  path: [number, number][];
  nodesExplored: number;
  pathLength: number;
}

const DIRS: [number, number][] = [[-1, 0], [0, 1], [1, 0], [0, -1]];
const key = (r: number, c: number) => `${r},${c}`;

// Manhattan distance heuristic: admissible (never overestimates) on 4-way grids
const heuristic = (r1: number, c1: number, r2: number, c2: number) =>
  Math.abs(r1 - r2) + Math.abs(c1 - c2);

export function runSearch(
  grid: CellType[][],
  start: [number, number],
  goal: [number, number],
  algo: AlgoType,
  weight = 1.0
): SearchOutput {
  const rows = grid.length;
  const cols = grid[0].length;
  const visitedOrder: [number, number][] = [];
  const parent = new Map<string, [number, number] | null>();
  const closed = new Set<string>();

  const startKey = key(start[0], start[1]);
  const goalKey = key(goal[0], goal[1]);
  parent.set(startKey, null);

  const reconstruct = (): [number, number][] => {
    if (!parent.has(goalKey)) return [];
    const path: [number, number][] = [];
    let curr: [number, number] | null = goal;
    while (curr) {
      path.push(curr);
      curr = parent.get(key(curr[0], curr[1])) ?? null;
    }
    return path.reverse();
  };

  if (algo === 'bfs' || algo === 'dfs') {
    const frontier: [number, number][] = [start];
    if (algo === 'bfs') closed.add(startKey);

    while (frontier.length > 0) {
      const curr = algo === 'bfs' ? frontier.shift()! : frontier.pop()!;
      const ck = key(curr[0], curr[1]);

      if (algo === 'dfs') {
        if (closed.has(ck)) continue;
        closed.add(ck);
      }
      visitedOrder.push(curr);
      if (ck === goalKey) break;

      for (const [dr, dc] of DIRS) {
        const nr = curr[0] + dr;
        const nc = curr[1] + dc;
        const nk = key(nr, nc);
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
        if (grid[nr][nc] === 'wall' || closed.has(nk)) continue;

        if (algo === 'bfs') {
          closed.add(nk);
          parent.set(nk, curr);
          frontier.push([nr, nc]);
        } else {
          if (!parent.has(nk)) parent.set(nk, curr);
          frontier.push([nr, nc]);
        }
      }
    }
  } else {
    // Priority-driven search: Greedy (g=0, w=1) or A* (f = g + w * h)
    const gScore = new Map<string, number>([[startKey, 0]]);
    const open: { pos: [number, number]; f: number }[] = [
      { pos: start, f: heuristic(start[0], start[1], goal[0], goal[1]) },
    ];

    while (open.length > 0) {
      open.sort((a, b) => a.f - b.f);
      const { pos: curr } = open.shift()!;
      const ck = key(curr[0], curr[1]);

      if (closed.has(ck)) continue;
      closed.add(ck);
      visitedOrder.push(curr);
      if (ck === goalKey) break;

      const currentG = gScore.get(ck) ?? Infinity;
      for (const [dr, dc] of DIRS) {
        const nr = curr[0] + dr;
        const nc = curr[1] + dc;
        const nk = key(nr, nc);
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
        if (grid[nr][nc] === 'wall' || closed.has(nk)) continue;

        const tentativeG = currentG + 1;
        if (tentativeG < (gScore.get(nk) ?? Infinity)) {
          parent.set(nk, curr);
          gScore.set(nk, tentativeG);
          const h = heuristic(nr, nc, goal[0], goal[1]);
          const f = algo === 'greedy' ? h : tentativeG + weight * h;
          open.push({ pos: [nr, nc], f });
        }
      }
    }
  }

  const path = reconstruct();
  return {
    visitedOrder,
    path,
    nodesExplored: visitedOrder.length,
    pathLength: path.length > 0 ? path.length - 1 : 0,
  };
}
