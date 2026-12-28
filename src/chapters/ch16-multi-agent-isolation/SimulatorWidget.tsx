import React, { useState } from 'react';
import { IsolationScenario, IsolationTopology, simulateMultiAgentIsolation } from './isolationEngine';
import { PipelineTopologyVisual } from './PipelineTopologyVisual';

export const SimulatorWidget: React.FC = () => {
  const [topology, setTopology] = useState<IsolationTopology>('monolith');
  const [scenario, setScenario] = useState<IsolationScenario>('web_vendor');
  const [taintTracking, setTaintTracking] = useState(true);
  const [ephemeralWorker, setEphemeralWorker] = useState(true);

  const res = simulateMultiAgentIsolation({ topology, scenario, taintTracking, ephemeralWorker });
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };
  const btn = (on: boolean): React.CSSProperties => ({
    width: '100%', padding: 8, borderRadius: 6, border: 'none', fontWeight: 700, cursor: 'pointer',
    background: on ? '#16a34a' : '#475569', color: '#fff',
  });

  const outColor = res.outcome === 'AGENT_HIJACKED' ? '#f87171' : '#4ade80';

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Multi-Agent Isolation Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Agent Architecture</label>
          <select value={topology} onChange={(e) => setTopology(e.target.value as IsolationTopology)} style={sel}>
            <option value="monolith">A: Single Monolithic Agent</option>
            <option value="raw_handoff">B: Dual Agents (Free-Text Handoff)</option>
            <option value="schema_airlock">C: Researcher + JSON Schema Airlock</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>External Data Payload</label>
          <select value={scenario} onChange={(e) => setScenario(e.target.value as IsolationScenario)} style={sel}>
            <option value="web_vendor">Attack 1: Booby-Trapped Vendor Website</option>
            <option value="malicious_ticket">Attack 2: Poisoned Refund Email</option>
            <option value="clean_research">Baseline 3: Clean Partner Release Notes</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Provenance Guard</label>
          <button onClick={() => setTaintTracking((v) => !v)} style={btn(taintTracking)}>
            Data Taint Tracking: {taintTracking ? 'ON' : 'OFF'}
          </button>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Worker Lifecycle</label>
          <button onClick={() => setEphemeralWorker((v) => !v)} style={btn(ephemeralWorker)}>
            Ephemeral Sandbox: {ephemeralWorker ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      <PipelineTopologyVisual res={res} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Pipeline Security Verdict</div><div style={{ fontSize: 18, fontWeight: 700, marginTop: 4, color: outColor }}>{res.outcome}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Privilege Separation Score</div><div style={{ fontSize: 20, fontWeight: 700, marginTop: 4, color: '#38bdf8' }}>{res.taintScore} / 100</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Architecture Diagnosis</div><div style={{ fontSize: 12, fontWeight: 600, marginTop: 4, color: '#e2e8f0' }}>{res.summary}</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Guided Experiment:</strong> Start on <em>Architecture A (Single Monolithic Agent)</em>—the hidden website CSS command immediately hijacks the agent to email Q4 CRM leads! Switch to <em>Architecture B (Dual Agents with Free-Text Handoff)</em> and turn <strong>Data Taint Tracking OFF</strong>—notice how the injection hops from Researcher to Executor like a worm! Finally, select <em>Architecture C (Researcher + JSON Schema Airlock)</em> to strip all free-form text and neutralize the attack deterministically.
      </div>
    </section>
  );
};
