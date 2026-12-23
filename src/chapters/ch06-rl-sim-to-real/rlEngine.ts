export interface Point { x: number; y: number; }
export interface RolloutResult { path: Point[]; totalReward: number; reachedGoal: boolean; collisions: number; }

const START: Point = { x: 40, y: 200 };
const GOAL: Point = { x: 365, y: 55 };
const OBS: Point = { x: 202, y: 128 };
const OBS_R = 42;

export function initWeights(): number[] {
  return Array.from({ length: 42 }, (_, i) => Math.sin(i * 19.31) * 0.35);
}

function forwardPolicy(w: number[], p: Point): Point {
  const inp = [(GOAL.x - p.x) / 200, (GOAL.y - p.y) / 200, (OBS.x - p.x) / 200, (OBS.y - p.y) / 200];
  let vx = 0, vy = 0;
  for (let h = 0; h < 6; h++) {
    let z = w[24 + h];
    for (let i = 0; i < 4; i++) z += w[h * 4 + i] * inp[i];
    const a = Math.tanh(z);
    vx += w[30 + h] * a;
    vy += w[36 + h] * a;
  }
  const mag = Math.hypot(vx, vy) || 1;
  const speed = Math.min(11, mag * 8);
  return { x: (vx / mag) * speed, y: (vy / mag) * speed };
}

export function runRollout(
  w: number[],
  opts: { penalty: number; noisy: boolean; safetyShield: boolean; seed?: number }
): RolloutResult {
  let curr = { ...START };
  const path: Point[] = [{ ...curr }];
  let totalReward = 0, collisions = 0, reachedGoal = false;

  for (let step = 0; step < 48; step++) {
    const jitter = opts.noisy ? Math.sin((step + (opts.seed ?? 1)) * 7.1) * 10 : 0;
    const sensed = { x: curr.x + jitter, y: curr.y - jitter * 0.7 };
    let act = forwardPolicy(w, sensed);
    const windX = opts.noisy ? 2.1 : 0;
    const windY = opts.noisy ? 1.8 : 0;
    let next = { x: Math.max(10, Math.min(395, curr.x + act.x + windX)), y: Math.max(10, Math.min(240, curr.y + act.y + windY)) };

    const dObs = Math.hypot(next.x - OBS.x, next.y - OBS.y);
    if (opts.safetyShield && dObs < OBS_R + 6) {
      const ang = Math.atan2(next.y - OBS.y, next.x - OBS.x);
      next = { x: OBS.x + Math.cos(ang) * (OBS_R + 6), y: OBS.y + Math.sin(ang) * (OBS_R + 6) };
    } else if (dObs < OBS_R) {
      collisions++;
      totalReward -= opts.penalty;
    }

    const prevD = Math.hypot(GOAL.x - curr.x, GOAL.y - curr.y);
    const newD = Math.hypot(GOAL.x - next.x, GOAL.y - next.y);
    totalReward += (prevD - newD) * 0.45 - 0.25;
    curr = next;
    path.push({ ...curr });

    if (newD < 18) { reachedGoal = true; totalReward += 120; break; }
  }
  return { path, totalReward: Math.round(totalReward), reachedGoal, collisions };
}

export function trainPolicy(weights: number[], generations: number, penalty: number, domainRand: boolean): number[] {
  let best = [...weights];
  const evalW = (cand: number[]) =>
    [1, 2, 3].reduce((acc, s) => acc + runRollout(cand, { penalty, noisy: domainRand, safetyShield: false, seed: s }).totalReward, 0) / 3;
  let bestScore = evalW(best);

  for (let g = 0; g < generations; g++) {
    for (let k = 0; k < 10; k++) {
      const cand = best.map((v, idx) => v + Math.sin((g * 31 + k * 17 + idx) * 12.989) * 0.22);
      const score = evalW(cand);
      if (score > bestScore) { bestScore = score; best = cand; }
    }
  }
  return best;
}
