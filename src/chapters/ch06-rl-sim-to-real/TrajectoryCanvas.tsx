import React from 'react';
import { RolloutResult } from './rlEngine';

export const TrajectoryCanvas: React.FC<{ rollout: RolloutResult; realWorld: boolean; safetyShield: boolean }> = ({
  rollout, realWorld, safetyShield,
}) => {
  const pointsAttr = rollout.path.map((p) => `${p.x},${p.y}`).join(' ');
  const last = rollout.path[rollout.path.length - 1];

  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, display: 'inline-block' }}>
      <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>
        Environment: <strong style={{ color: realWorld ? '#fb923c' : '#38bdf8' }}>{realWorld ? 'Real World (Wind + Sensor Noise)' : 'Clean Physics Simulator'}</strong>
      </div>
      <svg width={410} height={250} style={{ background: '#0f172a', borderRadius: 8, display: 'block' }}>
        {safetyShield && <circle cx={202} cy={128} r={48} fill="none" stroke="#38bdf8" strokeDasharray="4 4" strokeWidth={1.5} />}
        <circle cx={202} cy={128} r={42} fill="rgba(239, 68, 68, 0.22)" stroke="#ef4444" strokeWidth={2} />
        <text x={165} y={132} fill="#fca5a5" fontSize={11} fontWeight={700}>Fragile Obstacle</text>

        <circle cx={365} cy={55} r={18} fill="rgba(34, 197, 94, 0.25)" stroke="#22c55e" strokeWidth={2} />
        <text x={351} y={32} fill="#4ade80" fontSize={11} fontWeight={700}>Goal</text>

        <polyline fill="none" stroke={rollout.collisions > 0 ? '#f87171' : '#facc15'} strokeWidth={3} points={pointsAttr} />
        <circle cx={40} cy={200} r={7} fill="#38bdf8" />
        <text x={24} y={222} fill="#94a3b8" fontSize={11}>Start</text>
        <circle cx={last.x} cy={last.y} r={6} fill={rollout.reachedGoal ? '#4ade80' : '#ef4444'} />
      </svg>
    </div>
  );
};
