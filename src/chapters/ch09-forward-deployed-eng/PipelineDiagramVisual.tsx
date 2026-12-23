import React from 'react';
import { StageStatus } from './fdeEngine';

export const PipelineDiagramVisual: React.FC<{ stages: StageStatus[] }> = ({ stages }) => (
  <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
    <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 10 }}>
      <strong>Live Customer VPC Integration Pipeline:</strong>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 10 }}>
      {stages.map((s) => {
        const border = s.state === 'ok' ? '#22c55e' : s.state === 'degraded' ? '#facc15' : '#ef4444';
        const badge = s.state === 'ok' ? 'HEALTHY' : s.state === 'degraded' ? 'DEGRADED / FALLBACK' : 'BROKEN';
        return (
          <div key={s.name} style={{ background: '#0f172a', border: `1px solid ${border}`, borderRadius: 8, padding: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#f8fafc' }}>{s.name}</span>
              <span style={{ fontSize: 10, fontWeight: 700, color: border }}>{badge}</span>
            </div>
            <div style={{ fontSize: 12, color: '#cbd5e1' }}>{s.detail}</div>
          </div>
        );
      })}
    </div>
  </div>
);
