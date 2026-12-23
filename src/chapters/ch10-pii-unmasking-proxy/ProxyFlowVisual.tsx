import React from 'react';
import { ProxyResult } from './piiEngine';

export const ProxyFlowVisual: React.FC<{ res: ProxyResult; proxyEnabled: boolean }> = ({ res, proxyEnabled }) => {
  const box: React.CSSProperties = { background: '#0f172a', border: '1px solid #334155', borderRadius: 8, padding: 12, fontSize: 12 };
  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10, marginBottom: 14 }}>
        <div style={{ ...box, borderColor: proxyEnabled ? '#22c55e' : '#ef4444' }}>
          <div style={{ fontWeight: 700, color: proxyEnabled ? '#4ade80' : '#f87171', marginBottom: 6 }}>
            1. Outbound Payload Sent to Cloud LLM
          </div>
          <div style={{ color: '#e2e8f0', fontFamily: 'monospace', lineHeight: 1.5 }}>{res.maskedForLlm}</div>
        </div>
        <div style={box}>
          <div style={{ fontWeight: 700, color: '#38bdf8', marginBottom: 6 }}>
            2. Raw Cloud LLM Response (Zero PII Known)
          </div>
          <div style={{ color: '#cbd5e1', fontFamily: 'monospace', lineHeight: 1.5 }}>{res.llmRawReply}</div>
        </div>
        <div style={{ ...box, borderColor: '#a855f7' }}>
          <div style={{ fontWeight: 700, color: '#d8b4fe', marginBottom: 6 }}>
            3. Restored Internal User Output
          </div>
          <div style={{ color: '#f8fafc', fontFamily: 'monospace', lineHeight: 1.5 }}>{res.restoredReply}</div>
        </div>
      </div>

      <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
        <strong>Immutable Hash-Chained Compliance Audit Log ({res.auditLog.length} events, 0 raw PII bytes logged):</strong>
      </div>
      <div style={{ maxHeight: 135, overflowY: 'auto', background: '#0f172a', borderRadius: 6, padding: 8, fontFamily: 'monospace', fontSize: 11 }}>
        {res.auditLog.length === 0 ? (
          <div style={{ color: '#f87171' }}>NO AUDIT TRAIL — Proxy disabled! Raw customer PII sent unmasked to external LLM.</div>
        ) : (
          res.auditLog.map((a) => (
            <div key={a.seq} style={{ color: a.direction === 'INBOUND_MASK' ? '#38bdf8' : '#4ade80', marginBottom: 3 }}>
              #{a.seq} [{a.direction}] {a.category} mapped as {a.surrogate} | chain_sha256:{a.chainHash}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
