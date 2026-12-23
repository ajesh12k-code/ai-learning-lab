import React, { useState } from 'react';
import { CredentialMode, evaluateAgentAuth } from './authBrokerEngine';
import { JwtServicesVisual } from './JwtServicesVisual';

export const SimulatorWidget: React.FC = () => {
  const [mode, setMode] = useState<CredentialMode>('static_admin');
  const [ttlMinutes, setTtlMinutes] = useState(5);
  const [elapsedMinutes, setElapsedMinutes] = useState(2);
  const [compromised, setCompromised] = useState(true);

  const res = evaluateAgentAuth(mode, ttlMinutes, elapsedMinutes, compromised);
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Agent Identity and Lateral Movement Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Credential Architecture</label>
          <select value={mode} onChange={(e) => setMode(e.target.value as CredentialMode)} style={sel}>
            <option value="static_admin">A: Static Admin API Key (*)</option>
            <option value="long_scoped">B: 24h Scoped Service Token</option>
            <option value="ephemeral_broker">C: Ephemeral Broker JWT</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
            Broker JWT TTL: <strong>{mode === 'ephemeral_broker' ? `${ttlMinutes} min` : 'Fixed'}</strong>
          </label>
          <input type="range" min="1" max="15" step="1" disabled={mode !== 'ephemeral_broker'} value={ttlMinutes} onChange={(e) => setTtlMinutes(parseInt(e.target.value, 10))} style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
            Time Since Mint: <strong>{elapsedMinutes} min</strong>
          </label>
          <input type="range" min="0" max="15" step="1" value={elapsedMinutes} onChange={(e) => setElapsedMinutes(parseInt(e.target.value, 10))} style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Agent Security State</label>
          <button onClick={() => setCompromised((v) => !v)} style={{ width: '100%', padding: 8, borderRadius: 6, border: 'none', fontWeight: 700, cursor: 'pointer', background: compromised ? '#dc2626' : '#16a34a', color: '#fff' }}>
            {compromised ? 'Hijacked (Lateral Pivot)' : 'Normal Support Task'}
          </button>
        </div>
      </div>

      <JwtServicesVisual res={res} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Unauthorized APIs Breached</div><div style={{ fontSize: 22, fontWeight: 700, color: res.breachedCount === 0 ? '#4ade80' : '#f87171' }}>{res.breachedCount} / 2</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Network Blast Radius</div><div style={{ fontSize: 22, fontWeight: 700, color: res.blastRadiusPct === 0 ? '#4ade80' : '#f87171' }}>{res.blastRadiusPct}%</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Lateral Pivot Defense</div><div style={{ fontSize: 15, fontWeight: 700, marginTop: 4, color: res.breachedCount === 0 ? '#4ade80' : '#f87171' }}>{res.breachedCount === 0 ? 'CONTAINED (Zero Pivot)' : 'COMPROMISED (Pivoting)'}</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Guided Experiment:</strong> Under <em>Mode A (Static Admin Key)</em> with the agent hijacked, notice <strong>100% Blast Radius</strong> as the attacker reads HR salaries and triggers refunds. Switch to <em>Mode C (Ephemeral Broker JWT)</em>—strict <code>tickets:read kb:read</code> scopes immediately block both breaches (<strong>0% Blast Radius</strong>). Then drag <strong>Time Since Mint</strong> past 5 minutes to watch the JWT self-destruct completely!
      </div>
    </section>
  );
};
