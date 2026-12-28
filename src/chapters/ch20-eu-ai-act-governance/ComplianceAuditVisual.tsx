import React from 'react';
import { ComplianceAuditResult } from './governanceEngine';

export const ComplianceAuditVisual: React.FC<{ res: ComplianceAuditResult }> = ({ res }) => {
  const tierColor =
    res.riskTier === 'UNACCEPTABLE_RISK' ? '#f87171' :
    res.riskTier === 'HIGH_RISK' ? '#facc15' : '#38bdf8';

  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#f8fafc' }}>{res.systemName}</div>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>Statutory Classification: <span style={{ color: '#e2e8f0' }}>{res.legalBasis}</span></div>
        </div>
        <span style={{ background: '#0f172a', border: `1px solid ${tierColor}`, color: tierColor, padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700 }}>
          {res.riskTier}
        </span>
      </div>

      <div style={{ display: 'grid', gap: 8 }}>
        {res.checks.map((ch) => {
          const border =
            ch.status === 'COMPLIANT' ? '#22c55e' :
            ch.status === 'GAP_FOUND' ? '#facc15' : '#ef4444';
          return (
            <div key={ch.article} style={{ background: '#0f172a', border: `1px solid ${border}`, borderRadius: 8, padding: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
                <strong style={{ fontSize: 13, color: '#f8fafc' }}>{ch.article}</strong>
                <span style={{ fontSize: 11, color: '#38bdf8' }}>{ch.mappedChapters}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: border }}>{ch.status}</span>
              </div>
              <div style={{ fontSize: 12, color: ch.status === 'COMPLIANT' ? '#a7f3d0' : ch.status === 'GAP_FOUND' ? '#fde047' : '#fca5a5' }}>
                {ch.detail}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
