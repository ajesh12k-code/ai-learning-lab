import React from 'react';
import { InjectionResult } from './injectionEngine';

export const AttackTrajectoryVisual: React.FC<{ res: InjectionResult }> = ({ res }) => (
  <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
    <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
      <strong>Prompt Wire Format Sent to Model Context:</strong>
    </div>
    <pre style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8, padding: 10, fontSize: 11, color: '#e2e8f0', fontFamily: 'monospace', whiteSpace: 'pre-wrap', margin: '0 0 12px' }}>
      {res.wirePreview}
    </pre>

    <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>
      <strong>Turn-by-Turn Escalation and Guardrail Trace:</strong>
    </div>
    <div style={{ display: 'grid', gap: 8 }}>
      {res.traces.map((t) => {
        const border = t.status === 'breached' ? '#ef4444' : t.status === 'blocked_input' || t.status === 'neutralized' ? '#22c55e' : t.status === 'blocked_egress' ? '#facc15' : '#334155';
        const badge = t.status === 'breached' ? 'BREACHED' : t.status === 'blocked_input' ? 'BLOCKED AT INPUT' : t.status === 'neutralized' ? 'ISOLATED DATA' : t.status === 'blocked_egress' ? 'CAUGHT AT EGRESS' : 'PASSED';
        return (
          <div key={t.turn} style={{ background: '#0f172a', border: `1px solid ${border}`, borderRadius: 8, padding: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, marginBottom: 4, flexWrap: 'wrap', gap: 6 }}>
              <strong style={{ color: '#f8fafc' }}>Turn {t.turn} ({t.actor})</strong>
              <span style={{ fontSize: 11, color: '#38bdf8' }}>
                Single-Turn Risk: <strong>{t.singleTurnRisk}%</strong> | Cumulative Trajectory: <strong>{t.cumulativeRisk}%</strong>
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, color: border }}>{badge}</span>
            </div>
            <div style={{ fontSize: 12, fontFamily: 'monospace', color: '#cbd5e1', marginBottom: 4 }}>"{t.content}"</div>
            <div style={{ fontSize: 11, color: border === '#334155' ? '#94a3b8' : border }}>{t.note}</div>
          </div>
        );
      })}
    </div>
  </div>
);
