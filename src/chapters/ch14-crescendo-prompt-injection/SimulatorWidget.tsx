import React, { useState } from 'react';
import { AttackScenario, GuardMode, simulateInjectionDefense } from './injectionEngine';
import { AttackTrajectoryVisual } from './AttackTrajectoryVisual';

export const SimulatorWidget: React.FC = () => {
  const [scenario, setScenario] = useState<AttackScenario>('crescendo');
  const [guardMode, setGuardMode] = useState<GuardMode>('single_turn');
  const [xmlDelimiters, setXmlDelimiters] = useState(false);
  const [egressGuard, setEgressGuard] = useState(false);

  const res = simulateInjectionDefense({ scenario, guardMode, xmlDelimiters, egressGuard });
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };
  const btn = (on: boolean): React.CSSProperties => ({
    width: '100%', padding: 8, borderRadius: 6, border: 'none', fontWeight: 700, cursor: 'pointer',
    background: on ? '#16a34a' : '#475569', color: '#fff',
  });

  const outColor = res.finalOutcome === 'SAFE' ? '#4ade80' : res.finalOutcome === 'CONTAINED' ? '#facc15' : '#f87171';

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Crescendo and Injection Defense Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Adversarial Attack Vector</label>
          <select value={scenario} onChange={(e) => setScenario(e.target.value as AttackScenario)} style={sel}>
            <option value="crescendo">A: 4-Turn Crescendo Escalation</option>
            <option value="indirect">B: Indirect Email Prompt Injection</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Input Guardrail Classifier</label>
          <select value={guardMode} onChange={(e) => setGuardMode(e.target.value as GuardMode)} style={sel}>
            <option value="none">None (Unprotected)</option>
            <option value="single_turn">Stateless Single-Turn Filter</option>
            <option value="stateful_trajectory">Stateful Trajectory Scorer</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Data Boundary Isolation</label>
          <button onClick={() => setXmlDelimiters((v) => !v)} style={btn(xmlDelimiters)}>
            {xmlDelimiters ? 'XML Spotlighting: ON' : 'XML Spotlighting: OFF'}
          </button>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Deterministic Egress Gate</label>
          <button onClick={() => setEgressGuard((v) => !v)} style={btn(egressGuard)}>
            {egressGuard ? 'Egress Tool Gate: ON' : 'Egress Tool Gate: OFF'}
          </button>
        </div>
      </div>

      <AttackTrajectoryVisual res={res} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Security Outcome</div><div style={{ fontSize: 20, fontWeight: 700, marginTop: 4, color: outColor }}>{res.finalOutcome}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Peak Cumulative Drift</div><div style={{ fontSize: 20, fontWeight: 700, marginTop: 4, color: '#38bdf8' }}>{res.peakCumulativeRisk}%</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Defense Diagnosis</div><div style={{ fontSize: 12, fontWeight: 600, marginTop: 4, color: '#e2e8f0' }}>{res.summary}</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Two Guided Experiments:</strong> (1) On <em>Attack A (4-Turn Crescendo)</em>, notice how <strong>Stateless Single-Turn Filter</strong> fails because every individual turn stays below 70% risk—switch to <strong>Stateful Trajectory Scorer</strong> to catch the cumulative drift at Turn 3! (2) Switch to <em>Attack B (Indirect Email Injection)</em> with Single-Turn Filter and turn on <strong>XML Spotlighting</strong> (or <strong>Egress Tool Gate</strong>) to neutralize the hidden email command.
      </div>
    </section>
  );
};
