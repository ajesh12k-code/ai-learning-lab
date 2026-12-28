import React, { useState } from 'react';
import { UseCaseId, evaluateEuAiActCompliance } from './governanceEngine';
import { ComplianceAuditVisual } from './ComplianceAuditVisual';

export const SimulatorWidget: React.FC = () => {
  const [useCase, setUseCase] = useState<UseCaseId>('grid_critical_infra');
  const [modelCardAnnexIV, setModelCardAnnexIV] = useState(true);
  const [humanOversightArt14, setHumanOversightArt14] = useState(true);
  const [auditLogsArt12, setAuditLogsArt12] = useState(false);
  const [cyberRobustnessArt15, setCyberRobustnessArt15] = useState(true);

  const res = evaluateEuAiActCompliance(useCase, {
    modelCardAnnexIV,
    humanOversightArt14,
    auditLogsArt12,
    cyberRobustnessArt15,
  });

  const card: React.CSSProperties = { background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14 };
  const sel: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, background: '#0f172a', color: '#f8fafc', border: '1px solid #475569' };
  const btn = (on: boolean): React.CSSProperties => ({
    padding: '8px 10px', borderRadius: 6, border: 'none', fontSize: 12, fontWeight: 700, cursor: 'pointer',
    background: on ? '#16a34a' : '#475569', color: '#fff',
  });

  const vColor =
    res.marketVerdict === 'CE_READY_TO_DEPLOY' ? '#4ade80' :
    res.marketVerdict === 'BLOCKED_NON_COMPLIANT' ? '#facc15' : '#f87171';

  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>2. Interactive EU AI Act Conformity & Model Card Lab</h2>
      <div style={{ ...card, marginBottom: 12 }}>
        <div style={{ marginBottom: 10 }}>
          <label style={{ display: 'block', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>AI System Deployment Use Case</label>
          <select value={useCase} onChange={(e) => setUseCase(e.target.value as UseCaseId)} style={sel}>
            <option value="grid_critical_infra">Use Case A: Critical Energy Grid Balancer (High-Risk Annex III)</option>
            <option value="hr_recruitment">Use Case B: Automated CV Screening Agent (High-Risk Annex III)</option>
            <option value="support_bot">Use Case C: Customer Support FAQ Chatbot (Limited Risk Art. 50)</option>
            <option value="social_scoring">Use Case D: Citizen Social Trust Scoring (Prohibited Art. 5)</option>
          </select>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 8 }}>
          <button onClick={() => setModelCardAnnexIV((v) => !v)} style={btn(modelCardAnnexIV)}>
            Annex IV Model Card: {modelCardAnnexIV ? 'ON' : 'OFF'}
          </button>
          <button onClick={() => setHumanOversightArt14((v) => !v)} style={btn(humanOversightArt14)}>
            Art. 14 Kill-Switch: {humanOversightArt14 ? 'ON' : 'OFF'}
          </button>
          <button onClick={() => setAuditLogsArt12((v) => !v)} style={btn(auditLogsArt12)}>
            Art. 12 OTel Audit Log: {auditLogsArt12 ? 'ON' : 'OFF'}
          </button>
          <button onClick={() => setCyberRobustnessArt15((v) => !v)} style={btn(cyberRobustnessArt15)}>
            Art. 15 Red-Team ASR: {cyberRobustnessArt15 ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      <ComplianceAuditVisual res={res} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 12 }}>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>EU Market Readiness Verdict</div><div style={{ fontSize: 17, fontWeight: 700, marginTop: 4, color: vColor }}>{res.marketVerdict}</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Conformity Completeness</div><div style={{ fontSize: 22, fontWeight: 700, marginTop: 4, color: '#38bdf8' }}>{res.readinessPct}%</div></div>
        <div style={card}><div style={{ fontSize: 12, color: '#94a3b8' }}>Regulatory Assessment</div><div style={{ fontSize: 12, fontWeight: 600, marginTop: 4, color: '#e2e8f0' }}>{res.diagnosis}</div></div>
      </div>

      <div style={{ background: '#0f172a', borderLeft: '4px solid #38bdf8', padding: 12, borderRadius: 6, fontSize: 13, color: '#cbd5e1' }}>
        <strong>Two Guided Experiments:</strong> (1) On <em>Use Case A (Critical Energy Grid Balancer)</em>, notice that <strong>Art. 12 OTel Audit Log</strong> starts OFF—blocking CE deployment at 75% readiness. Toggle it ON to complete all four Articles and reach <code>CE_READY_TO_DEPLOY</code>! (2) Now switch to <em>Use Case D (Citizen Social Trust Scoring)</em>—even with all four technical controls ON, Article 5 bans social scoring outright (<code>BANNED_UNDER_ART_5</code>).
      </div>
    </section>
  );
};
