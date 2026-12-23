import React from 'react';
import { GUARDRAIL_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Prompt Injection Defense Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Defense Control</th><th style={{ padding: 8 }}>Latency Cost</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {GUARDRAIL_DECISION_ROWS.map((r) => (
              <tr key={r.layer} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.layer}</td>
                <td style={{ padding: 8 }}>{r.latency}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Production Guardrail Engineering Takeaways</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Never Rely on Probabilistic Classifiers Alone:</strong> Any neural prompt-injection detector has false negatives against novel phrasing. Always pair classifiers with deterministic egress rules (e.g., blocking outbound emails or webhooks to domains outside an approved allowlist).</li>
          <li><strong>The Lethal Trifecta Warning (Ch 15-16 Preview):</strong> When a single agent simultaneously holds access to private data, reads untrusted external inputs, and can trigger external communication tools, indirect injection becomes critical—which is why Chapter 15 adds an MCP Inspection Proxy and Chapter 16 separates Researcher and Executor agents.</li>
        </ul>
      </div>
    </section>
  </>
);
