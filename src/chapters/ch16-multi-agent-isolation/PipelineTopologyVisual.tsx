import React from 'react';
import { IsolationResult } from './isolationEngine';

export const PipelineTopologyVisual: React.FC<{ res: IsolationResult }> = ({ res }) => (
  <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
    <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 10 }}>
      <strong>Trust Boundary Pipeline (Untrusted Ingestion {'->'} Airlock {'->'} Privileged Execution):</strong>
    </div>
    <div style={{ display: 'grid', gap: 10 }}>
      {res.zones.map((z) => {
        const border = z.status === 'safe' ? '#22c55e' : z.status === 'warn' ? '#facc15' : '#ef4444';
        const badge = z.status === 'safe' ? 'ISOLATED / SAFE' : z.status === 'warn' ? 'CONTAINED WARNING' : 'TRUST BOUNDARY BREACHED';
        return (
          <div key={z.zone} style={{ background: '#0f172a', border: `1px solid ${border}`, borderRadius: 8, padding: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
              <strong style={{ fontSize: 13, color: '#f8fafc' }}>{z.zone}</strong>
              <span style={{ fontSize: 11, color: '#38bdf8' }}>{z.trustLevel}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: border }}>{badge}</span>
            </div>
            <div style={{ fontSize: 11, fontFamily: 'monospace', color: '#e2e8f0', background: '#1e293b', padding: '6px 8px', borderRadius: 6, marginBottom: 4, wordBreak: 'break-word' }}>
              {z.payloadPreview}
            </div>
            <div style={{ fontSize: 12, color: border === '#22c55e' ? '#a7f3d0' : border === '#facc15' ? '#fde047' : '#fca5a5' }}>
              {z.note}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
