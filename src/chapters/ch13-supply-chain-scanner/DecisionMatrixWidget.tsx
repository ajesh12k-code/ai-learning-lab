import React from 'react';
import { SUPPLY_DECISION_ROWS } from './data';

export const DecisionMatrixWidget: React.FC = () => (
  <>
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>3. AI Supply Chain Control Decision Matrix</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #334155', color: '#38bdf8' }}>
              <th style={{ padding: 8 }}>Supply Chain Gate</th><th style={{ padding: 8 }}>CI/CD Cost</th>
              <th style={{ padding: 8 }}>When to Use</th><th style={{ padding: 8 }}>When NOT to Use</th>
            </tr>
          </thead>
          <tbody style={{ color: '#cbd5e1' }}>
            {SUPPLY_DECISION_ROWS.map((r) => (
              <tr key={r.control} style={{ borderBottom: '1px solid #334155' }}>
                <td style={{ padding: 8, fontWeight: 700, color: '#f8fafc' }}>{r.control}</td>
                <td style={{ padding: 8 }}>{r.overhead}</td><td style={{ padding: 8 }}>{r.use}</td><td style={{ padding: 8 }}>{r.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
    <section>
      <h2 style={{ fontSize: 19, color: '#f8fafc', marginBottom: 12 }}>4. Production AI Supply Chain Engineering Lessons</h2>
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 10, padding: 16 }}>
        <ul style={{ color: '#cbd5e1', paddingLeft: 20, margin: 0 }}>
          <li style={{ marginBottom: 8 }}><strong>Mirror Into an Internal Artifact Registry:</strong> Production servers should never download model weights straight from the public internet at startup. Scan and verify artifacts once in CI/CD, sign them with Sigstore/Cosign, and serve them from an internal read-only bucket.</li>
          <li><strong>Verify Model Cards and License Provenance (Ch 20 Preview):</strong> Supply chain scanning is not just about malware—automated CI gates also verify that downloaded weights carry commercial-friendly licenses (Apache-2.0 / MIT) rather than non-commercial research-only restrictions.</li>
        </ul>
      </div>
    </section>
  </>
);
