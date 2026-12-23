import React from 'react';
import { AUTH_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Agent Credential Architecture Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Credential Strategy</th><th style={{ padding: 8 }}>Blast Radius</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {AUTH_DECISION_ROWS.map((r) => (
              <tr key={r.pattern} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.pattern}</td>
                <td style={{ padding: 8 }}>{r.blastRadius}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Production Zero-Trust Agent Security Lessons</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Never Let the Agent Mint Its Own Scopes:</strong> The Auth Broker must determine allowed scopes from verified workflow policies and the human caller's OAuth2 token—never from LLM-generated arguments.</li>
          <li><strong>Workload Identity + Audience Pinning (SPIFFE / JWT aud):</strong> Always verify the <code>aud</code> claim on every internal microservice so a 5-minute token minted for the Support API cannot be replayed against Billing or HR services.</li>
        </ul>
      </div>
    </section>
  </>
);
