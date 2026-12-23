import React from 'react';
import { BrokerResult } from './authBrokerEngine';

export const JwtServicesVisual: React.FC<{ res: BrokerResult }> = ({ res }) => (
  <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 14 }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
      <div style={{ background: '#0f172a', border: `1px solid ${res.isExpired ? '#facc15' : '#38bdf8'}`, borderRadius: 8, padding: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 12 }}>
          <strong style={{ color: '#38bdf8' }}>Minted Broker JWT Claims</strong>
          <span style={{ fontWeight: 700, color: res.isExpired ? '#facc15' : '#4ade80' }}>
            {res.isExpired ? 'EXPIRED' : `ACTIVE (${res.remainingMinutes}m left)`}
          </span>
        </div>
        <pre style={{ margin: 0, fontSize: 11, color: '#e2e8f0', fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
          {JSON.stringify(res.jwtClaims, null, 2)}
        </pre>
      </div>

      <div style={{ display: 'grid', gap: 8 }}>
        {res.checks.map((c) => {
          const border = c.unauthorizedBreach ? '#ef4444' : c.allowed ? '#22c55e' : '#334155';
          const statusColor = c.unauthorizedBreach ? '#f87171' : c.allowed ? '#4ade80' : '#94a3b8';
          return (
            <div key={c.service} style={{ background: '#0f172a', border: `1px solid ${border}`, borderRadius: 8, padding: '8px 10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <strong style={{ color: '#f8fafc' }}>{c.service}</strong>
                <span style={{ fontSize: 11, color: '#94a3b8' }}>Need: <code>{c.requiredScope}</code></span>
              </div>
              <div style={{ fontSize: 11, fontFamily: 'monospace', color: statusColor, marginTop: 3 }}>
                {c.endpoint} — {c.reason}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);
