import React from 'react';
import { RAG_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Multi-Tenant and RBAC RAG Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Isolation Architecture</th><th style={{ padding: 8 }}>Scale Sweet Spot</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {RAG_DECISION_ROWS.map((r) => (
              <tr key={r.strategy} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.strategy}</td>
                <td style={{ padding: 8 }}>{r.scale}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Production Security Engineering Lessons</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Never Trust Client-Supplied Role Filters:</strong> Always derive user roles, groups, and tenant IDs from a cryptographically signed OAuth2/JWT token on your backend—never from a JSON field sent by the browser.</li>
          <li><strong>ACL Sync and Revocation Lag:</strong> When an employee changes departments or leaves the company, your ingestion pipeline must immediately update chunk metadata (or check live Zanzibar/OpenFGA permissions) so revoked users lose access right away.</li>
        </ul>
      </div>
    </section>
  </>
);
