import React from 'react';
import { ScannerResult } from './scannerEngine';

export const ArtifactScanVisual: React.FC<{ res: ScannerResult }> = ({ res }) => {
  const hashMatch = res.expectedSha === res.actualSha;
  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
      <div style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8, padding: 10, marginBottom: 12, fontFamily: 'monospace', fontSize: 12 }}>
        <div style={{ color: '#38bdf8', fontWeight: 700, marginBottom: 4 }}>
          Artifact: {res.fileName} ({res.format})
        </div>
        <div style={{ color: '#94a3b8' }}>Expected SHA-256: <span style={{ color: '#e2e8f0' }}>{res.expectedSha}...</span></div>
        <div style={{ color: '#94a3b8' }}>Computed SHA-256: <span style={{ color: hashMatch ? '#4ade80' : '#f87171' }}>{res.actualSha}...</span></div>
        <div style={{ color: '#facc15', marginTop: 6 }}>Header / Opcode Peek: {res.opcodePreview}</div>
      </div>

      <div style={{ display: 'grid', gap: 8 }}>
        {res.checks.map((c) => {
          const border = c.passed ? '#22c55e' : c.blockedByGate ? '#facc15' : '#ef4444';
          const badge = c.passed ? 'PASS' : c.blockedByGate ? 'CAUGHT & BLOCKED' : 'MISSED (COMPROMISED)';
          return (
            <div key={c.stage} style={{ background: '#0f172a', border: `1px solid ${border}`, borderRadius: 8, padding: '8px 12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}>
                <strong style={{ color: '#f8fafc' }}>{c.stage}</strong>
                <span style={{ fontWeight: 700, color: border }}>{badge}</span>
              </div>
              <div style={{ fontSize: 12, color: '#cbd5e1' }}>{c.detail}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
