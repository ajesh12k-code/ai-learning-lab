import React, { useState } from 'react';
import { initWeights, runRollout, trainPolicy } from './rlEngine';
import { TrajectoryCanvas } from './TrajectoryCanvas';

export const SimulatorWidget: React.FC = () => {
  const [weights, setWeights] = useState(() => initWeights());
  const [episodes, setEpisodes] = useState(0);
  const [penalty, setPenalty] = useState(110);
  const [domainRand, setDomainRand] = useState(false);
  const [realWorld, setRealWorld] = useState(false);
  const [safetyShield, setSafetyShield] = useState(false);

  const rollout = runRollout(weights, { penalty, noisy: realWorld, safetyShield, seed: 2 });
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const btn: React.CSSProperties = { background: '#0284c7', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 12px', fontSize: 12, fontWeight: 600, cursor: 'pointer' };

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive RL and Sim-to-Real Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
            Collision Penalty: <strong>-{penalty}</strong>
          </label>
          <input type="range" min="5" max="150" step="5" value={penalty} onChange={(e) => setPenalty(parseInt(e.target.value, 10))} style={{ width: '100%' }} />
          <div style={{ fontSize: 11, color: '#94a3b8' }}>-5 = Reckless | -110 = Safe Margin</div>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Sim Training Mode</label>
          <button onClick={() => setDomainRand((d) => !d)} style={{ ...btn, width: '100%', background: domainRand ? '#16a34a' : '#475569' }}>
            {domainRand ? 'Domain Randomization: ON' : 'Domain Randomization: OFF'}
          </button>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Test Deployment Target</label>
          <button onClick={() => setRealWorld((r) => !r)} style={{ ...btn, width: '100%', background: realWorld ? '#d97706' : '#0284c7' }}>
            {realWorld ? 'Testing in: Real World' : 'Testing in: Clean Sim'}
          </button>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Hardware Safety Interlock</label>
          <button onClick={() => setSafetyShield((s) => !s)} style={{ ...btn, width: '100%', background: safetyShield ? '#0284c7' : '#334155' }}>
            {safetyShield ? 'Safety Shield: ACTIVE' : 'Safety Shield: OFF'}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
        <button onClick={() => { setWeights((w) => trainPolicy(w, 25, penalty, domainRand)); setEpisodes((e) => e + 250); }} style={btn}>Train +250 Episodes</button>
        <button onClick={() => { setWeights((w) => trainPolicy(w, 80, penalty, domainRand)); setEpisodes((e) => e + 800); }} style={btn}>Train +800 Episodes</button>
        <button onClick={() => { setWeights(initWeights()); setEpisodes(0); }} style={{ ...btn, background: '#334155' }}>Reset Policy</button>
      </div>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start', marginBottom: 12 }}>
        <TrajectoryCanvas rollout={rollout} realWorld={realWorld} safetyShield={safetyShield} />
        <div style={{ flex: 1, minWidth: 230, display: 'grid', gap: 10 }}>
          <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Simulated Episodes Trained</div><div style={{ fontSize: 22, fontWeight: 700, color: '#38bdf8' }}>{episodes}</div></div>
          <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Episode Reward Score</div><div style={{ fontSize: 22, fontWeight: 700, color: rollout.totalReward > 100 ? '#4ade80' : '#facc15' }}>{rollout.totalReward}</div></div>
          <div style={card}>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>Deployment Outcome</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4, color: rollout.collisions > 0 ? '#f87171' : rollout.reachedGoal ? '#4ade80' : '#facc15' }}>
              {rollout.collisions > 0 ? `Collision Detected (${rollout.collisions} hits)` : rollout.reachedGoal ? 'Safe Goal Reached!' : 'Exploring / Incomplete'}
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Two Guided Experiments:</strong> (1) Set Collision Penalty to <strong>-5</strong> and train 800 episodes—the agent hacks the reward by plowing straight through the red obstacle! (2) Reset Policy, set Penalty to <strong>-110</strong>, train with Domain Randomization <strong>OFF</strong>, then switch Test Deployment to <strong>Real World</strong> to see wind blow it into a crash—then retrain with <strong>Domain Randomization ON</strong> to generalize safely!
      </div>
    </section>
  );
};
