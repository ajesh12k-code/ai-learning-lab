import React from 'react';
import { DECODING_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. Decoding Parameter Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Parameter Preset</th><th style={{ padding: 8 }}>Output Style</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {DECODING_DECISION_ROWS.map((r) => (
              <tr key={r.setting} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.setting}</td>
                <td style={{ padding: 8 }}>{r.behavior}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Real-World Problem Solving and AI Security Link</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Why Hallucinations Happen:</strong> Because an LLM optimizes for probable next tokens rather than verified truth, high temperature in factual apps causes confident fabrication.</li>
          <li><strong>Token-Splitting Security Bypass (Part V Preview):</strong> Naive banned-word filters check raw strings, whereas attackers split restricted words across token boundaries (e.g., sub-word smuggling or Base64) to sneak past keyword rules.</li>
        </ul>
      </div>
    </section>
  </>
);
