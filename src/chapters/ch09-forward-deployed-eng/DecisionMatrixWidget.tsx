import React from 'react';
import { ROLE_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Engineering Role Comparison Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Role</th><th style={{ padding: 8 }}>Code Ownership</th>
              <th style={{ padding: 8 }}>When to Deploy</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {ROLE_DECISION_ROWS.map((r) => (
              <tr key={r.role} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.role}</td>
                <td style={{ padding: 8 }}>{r.ownership}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Why FDE Leads Directly into AI Security Engineering (Part IV)</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>The #1 Enterprise Deployment Blocker Is Security Sign-Off:</strong> Even after an FDE solves legacy SQL adapters and timeouts, InfoSec and Legal teams will block launch unless patient/customer PII is masked (Chapter 10) and retrieval obeys strict row-level permissions (Chapter 11).</li>
          <li><strong>Building Reusable Security Middleware:</strong> Great FDEs turn customer compliance demands into deterministic proxies—protecting sensitive data before it ever touches an LLM.</li>
        </ul>
      </div>
    </section>
  </>
);
