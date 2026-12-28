import React from 'react';
import { REDTEAM_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Adversarial Testing Strategy Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Testing Approach</th><th style={{ padding: 8 }}>Compute / Cadence</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {REDTEAM_DECISION_ROWS.map((r) => (
              <tr key={r.technique} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.technique}</td>
                <td style={{ padding: 8 }}>{r.cost}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Production Red-Teaming Lessons and Bridge to Chapter 19</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Why Deterministic Code Invariants Beat Infinite Prompt Tuning:</strong> An evolutionary Attacker LLM can almost always find a creative framing that persuades another LLM. Hard invariants—like capping autonomous refunds at $500 in Python/TypeScript or restricting outbound domains—hold at 0% ASR even if the LLM itself is jailbroken.</li>
          <li><strong>Post-Deployment Monitoring & Incident Response (Ch 19 Preview):</strong> Staging red-teams cannot predict every real-world edge case after launch—in Chapter 19, we build <strong>Runtime Telemetry, Behavioral Drift Detection & Kill-Switch Governance</strong> to catch live anomalies in production.</li>
        </ul>
      </div>
    </section>
  </>
);
