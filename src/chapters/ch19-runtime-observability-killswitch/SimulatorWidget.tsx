import React, { useState } from 'react';
import { ContainmentPolicy, IncidentScenario, evaluateRuntimeGovernance } from './telemetryEngine';
import { TelemetryTimelineVisual } from './TelemetryTimelineVisual';

export const SimulatorWidget: React.FC = () => {
  const [scenario, setScenario] = useState<IncidentScenario>('runaway_loop');
  const [policy, setPolicy] = useState<ContainmentPolicy>('observe_only');
  const [zThreshold, setZThreshold] = useState(2.5);
  const [otelEnabled, setOtelEnabled] = useState(true);

  const res = evaluateRuntimeGovernance(scenario, policy, zThreshold, otelEnabled);
  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };

  const stateColor =
    res.systemState === 'HEALTHY' || res.systemState === 'CONTAINED_SAFE' ? '#4ade80' :
    res.systemState === 'SILENT_DEGRADATION' ? '#facc15' : '#f87171';

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive Runtime Telemetry & Kill-Switch Lab</h2>
      <div style={{ ...card, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 14, marginBottom: 12 }}>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Production Event Stream</label>
          <select value={scenario} onChange={(e) => setScenario(e.target.value as IncidentScenario)} style={sel}>
            <option value="runaway_loop">Incident A: Runaway Billing Loop</option>
            <option value="silent_drift">Incident B: Upstream Weight Drift</option>
            <option value="exfil_spike">Incident C: Off-Hours Webhook Exfil</option>
            <option value="normal_traffic">Baseline D: Healthy Traffic</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Containment & Kill-Switch Policy</label>
          <select value={policy} onChange={(e) => setPolicy(e.target.value as ContainmentPolicy)} style={sel}>
            <option value="observe_only">A: Passive Dashboards Only</option>
            <option value="soft_circuit_breaker">B: Soft Circuit Breaker + Fallback</option>
            <option value="hard_kill_switch">C: Hard Kill-Switch + JWT Revoke</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
            Drift Trip Threshold: <strong>{zThreshold.toFixed(1)}σ</strong>
          </label>
          <input type="range" min="1.5" max="4.0" step="0.5" value={zThreshold} onChange={(e) => setZThreshold(parseFloat(e.target.value))} style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>Telemetry Instrumentation</label>
          <button onClick={() => setOtelEnabled((v) => !v)} style={{ width: '100%', padding: 8, borderRadius: 6, border: 'none', fontWeight: 700, cursor: 'pointer', background: otelEnabled ? '#16a34a' : '#dc2626', color: '#fff' }}>
            {otelEnabled ? 'OTel GenAI Spans: ON' : 'OTel GenAI Spans: OFF'}
          </button>
        </div>
      </div>

      <TelemetryTimelineVisual res={res} zThreshold={zThreshold} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Runtime Governance State</div><div style={{ fontSize: 18, fontWeight: 700, marginTop: 4, color: stateColor }}>{res.systemState}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Uncontained Impact / MTTR</div><div style={{ fontSize: 18, fontWeight: 700, marginTop: 4, color: res.financialLossUsd === 0 ? '#4ade80' : '#f87171' }}>${res.financialLossUsd.toLocaleString()} • {res.mttrLabel}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Telemetry Diagnosis</div><div style={{ fontSize: 12, fontWeight: 600, marginTop: 4, color: '#e2e8f0' }}>{res.diagnosis}</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Two Guided Experiments:</strong> (1) On <em>Incident A (Runaway Billing Loop)</em> with <strong>Passive Dashboards Only</strong>, notice how the system suffers $4,850 in duplicate refunds despite red alerts—switch to <strong>Soft Circuit Breaker</strong> or <strong>Hard Kill-Switch</strong> to cut MTTR from hours to milliseconds! (2) Now toggle <strong>OTel GenAI Spans: OFF</strong>—even with Hard Kill-Switch selected, the system goes blind (<code>RUNAWAY_DAMAGE</code>), proving you cannot govern uninstrumented agents.
      </div>
    </section>
  );
};
