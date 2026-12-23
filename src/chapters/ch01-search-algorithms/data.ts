import { AlgoType } from './searchEngine';

export interface AlgoGuide {
  id: AlgoType;
  name: string;
  nickname: string;
  rule: string;
  analogy: string;
  tradeoff: string;
}

export const ALGO_GUIDES: AlgoGuide[] = [
  {
    id: 'bfs',
    name: 'Breadth-First Search (BFS)',
    nickname: 'The Expanding Ripple',
    rule: 'Queue (FIFO): Explore nearest unvisited neighbors ring-by-ring.',
    analogy: 'Like water pouring across a floor—it checks every square 1 step away, then 2 steps away, expanding evenly in all directions.',
    tradeoff: 'Guaranteed shortest path on unweighted grids, but wastes compute exploring away from the goal.',
  },
  {
    id: 'dfs',
    name: 'Depth-First Search (DFS)',
    nickname: 'The Stubborn Maze Runner',
    rule: 'Stack (LIFO): Commit to one direction until hitting a wall, then backtrack.',
    analogy: 'Like walking a hedge maze by always taking the first turn until hitting a dead end, then walking back to the last fork.',
    tradeoff: 'Uses very little memory, but produces winding paths with zero shortest-path guarantee.',
  },
  {
    id: 'greedy',
    name: 'Greedy Best-First Search',
    nickname: 'The Impatient Crow',
    rule: 'Priority = h(n): Always pick the square closest to the goal "as the crow flies."',
    analogy: 'Like walking straight toward a distant tower without checking for rivers or fences in between.',
    tradeoff: 'Blazingly fast in open rooms, but easily trapped in U-shaped dead ends because it ignores past steps.',
  },
  {
    id: 'astar',
    name: 'A* Search ("A-Star")',
    nickname: 'The Smart GPS',
    rule: 'Priority f(n) = g(n) + w · h(n): Past steps taken + estimated steps left.',
    analogy: 'Balances actual distance already driven g(n) with straight-line distance remaining h(n) so dead ends quickly look costly.',
    tradeoff: 'Mathematically guaranteed shortest path when w = 1.0, while exploring far fewer dead ends than BFS.',
  },
];

export const DECISION_ROWS = [
  { name: 'BFS', shortest: 'Yes (unweighted)', cost: 'High', use: 'Small grids, social graph degrees, nearest resource', avoid: 'Large maps or high-branching LLM reasoning trees' },
  { name: 'DFS', shortest: 'No', cost: 'Low memory', use: 'Checking if any path exists, cycle detection, backtracking', avoid: 'Robotics navigation or anywhere path cost matters' },
  { name: 'Greedy', shortest: 'No', cost: 'Very Low (open)', use: 'Fast approximations when obstacles are sparse', avoid: 'Concave traps or strict fuel/safety budgets' },
  { name: 'A* (w = 1.0)', shortest: 'Yes (admissible h)', cost: 'Low–Medium', use: 'Warehouse robots, drone routing, GPS navigation', avoid: 'Dynamic crowds (use D* Lite or RL instead)' },
  { name: 'Weighted A*', shortest: 'Approximate', cost: 'Very Low', use: 'Real-time robotics & bounded-token LLM search', avoid: 'Safety-critical routes where 1 extra step fails' },
];
