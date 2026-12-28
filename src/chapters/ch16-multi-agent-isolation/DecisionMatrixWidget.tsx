import React from 'react';
import { ISOLATION_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Multi-Agent Isolation Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Agent Topology</th><th style={{ padding: 8 }}>Security Posture</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {ISOLATION_DECISION_ROWS.map((r) => (
              <tr key={r.topology} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.topology}</td>
                <td style={{ padding: 8 }}>{r.security}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Production Zero-Trust Architecture and Bridge to Part VI</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Plan-Then-Execute (CaMeL Pattern):</strong> Lock the Executor's tool-call plan before reading untrusted web data whenever possible—so external content can only fill typed data slots, never add new tool steps.</li>
          <li><strong>Proving Security Continuously (Part VI Preview):</strong> Architectural isolation is only as strong as your regression tests—starting in Chapter 17, we move into <strong>Production Eval, Red-Teaming, and Governance</strong> to build CI/CD evaluation harnesses that verify these defenses on every commit.</li>
        </ul>
      </div>
    </section>
  </>
);
