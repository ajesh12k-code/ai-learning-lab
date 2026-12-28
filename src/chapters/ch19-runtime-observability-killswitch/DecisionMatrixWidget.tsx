import React from 'react';
import { GOVERNANCE_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Runtime Governance & Incident Response Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Control Tier</th><th style={{ padding: 8 }}>Mean Time to Contain</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {GOVERNANCE_DECISION_ROWS.map((r) => (
              <tr key={r.control} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.control}</td>
                <td style={{ padding: 8 }}>{r.mttr}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Production Telemetry Lessons and Capstone Bridge (Chapter 20)</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Never Log Raw Customer PII in OpenTelemetry Traces:</strong> Combine Chapter 19 observability with Chapter 10's PII Unmasking Proxy so traces record surrogate IDs, token counts, tool names, and faithfulness scores without turning your observability backend into a GDPR liability.</li>
          <li><strong>Regulatory Accountability & EU AI Act Capstone (Ch 20 Preview):</strong> Continuous post-market monitoring, human oversight kill-switches, and immutable audit logs are explicit legal requirements under Article 9, Article 14, and Article 72 of the <strong>EU AI Act</strong>—which we bring together in our final capstone chapter!</li>
        </ul>
      </div>
    </section>
  </>
);
