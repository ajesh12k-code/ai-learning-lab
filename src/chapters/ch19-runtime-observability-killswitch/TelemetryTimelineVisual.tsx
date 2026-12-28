import React from 'react';
import { GovernanceResult } from './telemetryEngine';

export const TelemetryTimelineVisual: React.FC<{ res: GovernanceResult; zThreshold: number }> = ({ res, zThreshold }) => (
  <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6, fontSize: 12, color: '#94a3b8', marginBottom: 10 }}>
      <span><strong>Live Production Stream:</strong> <span style={{ color: '#f8fafc' }}>{res.scenarioTitle}</span></span>
      <span><strong>Anomaly Trip Bar:</strong> <span style={{ color: '#38bdf8' }}>Z-Score ≥ {zThreshold.toFixed(1)}σ</span></span>
    </div>

    <div style={{ display: 'grid', gap: 8 }}>
      {res.spans.map((sp) => {
        const border =
          sp.status === 'critical' ? '#ef4444' :
          sp.status === 'warning' ? '#facc15' :
          sp.status === 'blind' ? '#64748b' : '#22c55e';
        const badge =
          sp.status === 'critical' ? 'TRIPPED (> THRESHOLD)' :
          sp.status === 'warning' ? 'ELEVATED DRIFT' :
          sp.status === 'blind' ? 'UNINSTRUMENTED (BLIND)' : 'NOMINAL';

        return (
          <div key={sp.step} style={{ background: '#0f172a', border: `1px solid ${border}`, borderRadius: 8, padding: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#38bdf8', fontFamily: 'monospace' }}>
                [{sp.step}] {sp.spanName}
              </span>
              <span style={{ fontSize: 11, color: '#cbd5e1' }}>
                Anomaly Z-Score: <strong>{sp.status === 'blind' ? 'N/A' : `${sp.zScore.toFixed(1)}σ`}</strong>
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, color: border }}>{badge}</span>
            </div>
            <div style={{ fontSize: 11, fontFamily: 'monospace', color: '#e2e8f0', background: '#1e293b', padding: '5px 8px', borderRadius: 5 }}>
              {sp.attributes}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
